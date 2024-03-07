import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  AllInclusiveTable,
  ChatActionNoteOption,
  ChatActionType,
  MessageType,
  SHARED_SVGS,
  SchemeTypes,
  TableSkeleton,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import {
  PriceListMessageItem,
  ProductVariants,
  dispatch,
  getChatActionDrawer,
  getConfigByTableKey,
  getCurrentChannel,
  getPaginationKey,
  getWorkspaceId,
  updateChatActionDrawer,
  updatePaginationKey,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { Drawer } from '@mui/material';
import { Avatar } from '../../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { ViewVariant } from './chat-drawer';
import { TextInput } from '../../text-input';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { CustomHeader } from '@zonofi/seller-design-system';
import { isNaN } from 'lodash';

interface ProductsList extends ProductVariants {
  newPrice?: string;
}

interface ChatActionPricesDrawerProps {
  publishMessage: (
    type: MessageType,
    data: PriceListMessageItem[],
    text?: string
  ) => void;
  suggestions: string[];
}

const NOTE_OPTIONS: ChatActionNoteOption[] = [
  { id: '1', label: 'Order today to avail at this prices' },
  { id: '2', label: 'Order more quantity to avail offers' },
  { id: '3', label: 'Logistic charges will be applied' },
  {
    id: '4',
    label: 'Logistic and Labour charges will be applied',
  },
  { id: 'custom', label: 'Custom note' },
];

export const ChatActionPricesDrawer: React.FC<ChatActionPricesDrawerProps> = ({
  publishMessage,
  suggestions,
}) => {
  const theme = useContext(ThemeContext).theme;
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId, customerId } = currentChannel || {};
  const pagination = useAppSelector(getPaginationKey);

  const [addNoteToggle, setAddNoteToggle] = useState(false);
  const [selectedNote, setSelectedNote] = useState('');
  const [view, updateView] = useState<ViewVariant>('search');
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);

  const [searchKey, setSearchKey] = useState<string>('');
  const [listOptions, setListOptions] = useState<ProductsList[]>([]);
  const [selectedOptions, setSelectedOptions] = useState<ProductsList[]>([]);
  const [note, setNote] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');

  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const [productsListAPI, productsListAPIResponse] =
    useGetProductsListMutation();

  const messageData = useMemo(() => {
    return selectedOptions.map((product) => {
      const {
        id,
        newPrice,
        minOrderQty,
        taxCategory,
        sku,
        name,
        promotions,
        enabled,
      } = product;

      let promotion = '';
      if (promotions.length > 0) {
        const { promotionType, minQtyASC, freeQtyASC, discount } =
          promotions[0];
        if (promotionType === SchemeTypes.BUYXGETY) {
          promotion = `Order ${minQtyASC} quantity and get ${freeQtyASC} free`;
        } else {
          promotion = `Order ${minQtyASC} quantity, get ${discount}% off`;
        }
      }

      return {
        id,
        price: Number(newPrice),
        minOrderQty,
        taxCategory: taxCategory.name,
        sku,
        name,
        promotion,
        isActive: enabled,
      };
    });
  }, [selectedOptions]);

  const updatePrice = (productId: number, newPrice: string) => {
    if (typeof Number(newPrice) === 'number') {
      setSelectedOptions(
        selectedOptions?.map((product) => {
          if (product?.id === productId) {
            return {
              ...product,
              newPrice: Number(newPrice)?.toFixed(2),
            };
          } else {
            return product;
          }
        })
      );
    }
  };

  const onCheckUnCheck = (item: ProductsList) => {
    if (selectedOptions?.find((i) => i?.id === item?.id)) {
      setSelectedOptions((prevState) => {
        return [...(prevState?.filter((i) => i?.id !== item?.id) || [])];
      });
    } else {
      setSelectedOptions((prevState) => {
        return [...prevState, item];
      });
    }
  };

  const onClickNoteOption = (item: ChatActionNoteOption) => {
    const { id, label } = item;
    if (selectedNote === id) {
      setSelectedNote('');
      setNote('');
    } else {
      setSelectedNote(id);
      setNote(id === 'custom' ? '' : label);
    }
  };

  const onCloseActionDrawer = () => {
    updateView('search');
    setSelectedNote('');
    setAddNoteToggle(false);
    setSearchKey('');
    setSelectedOptions([]);
    setNote('');
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.SEND_PRICES,
        suggestions: [],
        orderId: null,
        customerId: undefined,
        timetoken: '',
      })
    );
  };

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const renderTopSection = () => {
    switch (view) {
      case 'search':
        return (
          <div className="search">
            <div className="search_bar">
              <COMMS_SVGS.Search className="icon" />
              <input
                value={searchKey}
                onChange={(e) => setSearchKey(e?.target?.value)}
                placeholder={'Search SKU, Product Name'}
                style={theme.fontConfig.regular}
              />
            </div>
            {suggestions.length > 0 && (
              <div className="suggestions">
                <span className="title" style={theme.fontConfig.regular}>
                  Suggestions:
                </span>
                {suggestions.map((val) => (
                  <span
                    className="chip"
                    style={theme.fontConfig.semiBold}
                    onClick={() => setSearchKey(val)}
                  >
                    {val}
                  </span>
                ))}
              </div>
            )}
          </div>
        );
      case 'review':
        return (
          <div>
            <div
              className="review"
              style={theme.fontConfig.semiBold}
              onClick={() => updateView('search')}
            >
              <COMMS_SVGS.RightArrow className="arrow" />
              Back
            </div>
            <div className="divider" />
          </div>
        );
      default:
        return null;
    }
  };

  const renderTable = () => {
    switch (view) {
      case 'search':
        return productsListAPIResponse?.isError ||
          productsListAPIResponse?.data?.products?.length === 0 ? (
          <span style={{ ...theme.fontConfig.regular, padding: 14 }}>
            No Products Found
          </span>
        ) : (
          <>
            <div className="divider" />
            <div style={{ paddingRight: 10 }}>
              <CustomHeader
                left={[]}
                right={['pagination']}
                pagination={{
                  startRecord: productsListAPIResponse?.data?.startRecord ?? 0,
                  endRecord: productsListAPIResponse?.data?.endRecord ?? 0,
                  totalRecords: productsListAPIResponse?.data?.total ?? 0,
                  setPageNo: setPageNo,
                  pageNo: pageNo,
                  lastPage: Math.ceil(
                    productsListAPIResponse?.data?.total / pageSize
                  ),
                  setPageSize: onSelectPage,
                  pageSize: pageSize,
                }}
              />
            </div>
            {productsListAPIResponse?.isLoading ? (
              <TableSkeleton columnCount={5} />
            ) : (
              <AllInclusiveTable
                columns={columns}
                data={getRowCellDataMap(listOptions ?? [])}
              />
            )}
          </>
        );
      case 'review':
        return (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(selectedOptions ?? [])}
          />
        );
      default:
        return null;
    }
  };

  const renderFooter = () => {
    switch (view) {
      case 'search':
        return (
          <div className="action-footer">
            <div className="action-bar">
              <span className="selected-text" style={theme.fontConfig.semiBold}>
                {`${selectedOptions.length} Products Selected`}
              </span>
              <button
                style={theme.fontConfig.semiBold}
                onClick={() => updateView('review')}
              >
                Review and Send
                <COMMS_SVGS.RightArrow />
              </button>
            </div>
          </div>
        );
      case 'review':
        return (
          <div className="action-footer">
            {NOTE_OPTIONS && NOTE_OPTIONS?.length > 0 && (
              <div className="add-note">
                <span
                  className="text"
                  style={theme.fontConfig.regular}
                  onClick={() => setAddNoteToggle(!addNoteToggle)}
                >
                  Add Note{' '}
                  <COMMS_SVGS.RightArrow
                    style={{ rotate: addNoteToggle ? '90deg' : '270deg' }}
                    width={18}
                  />
                </span>
                {addNoteToggle && (
                  <>
                    <div className="note-options">
                      {NOTE_OPTIONS.map((item) => (
                        <span
                          key={item.id}
                          onClick={() => onClickNoteOption(item)}
                          className="option"
                          style={theme.fontConfig.regular}
                        >
                          {selectedNote === item.id ? (
                            <COMMS_SVGS.CheckboxChecked />
                          ) : (
                            <COMMS_SVGS.CheckboxUnchecked />
                          )}
                          {item.label}
                        </span>
                      ))}
                    </div>
                    {selectedNote === 'custom' && (
                      <TextInput
                        className={'custom-note'}
                        rows={3}
                        initialText={note}
                        onInputChange={setNote}
                        placeholder="Add Note..."
                      />
                    )}
                  </>
                )}
              </div>
            )}
            <div className="action-bar">
              <span className="selected-text" style={theme.fontConfig.semiBold}>
                {`${selectedOptions.length} Selected`}
              </span>
              <button
                style={theme.fontConfig.semiBold}
                onClick={() => {
                  publishMessage(MessageType.PRICE_LIST, messageData, note);
                  onCloseActionDrawer();
                }}
              >
                Send Price List
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  useEffect(() => {
    if (actionDrawer?.open) {
      productsListAPI({
        workspaceId: workspaceId,
        params: {
          pageNo: searchKey?.length ? 1 : pageNo,
          pageSize: pageSize,
        },
        body: {
          searchKey: searchKey,
          customerId: customerId,
          sortDirection: sortDirection,
          sortBy: sortBy,
        },
      });
    }
  }, [actionDrawer?.open, searchKey, pageNo, pageSize, sortBy, sortDirection]);

  useEffect(() => {
    if (productsListAPIResponse?.isSuccess && productsListAPIResponse?.data) {
      const productsData = productsListAPIResponse?.data?.products?.map(
        ({ productVariants }) => {
          return {
            ...productVariants[0],
            newPrice: (productVariants[0]?.PTR / 100)?.toFixed(2),
          };
        }
      );
      setListOptions(productsData);
    }
  }, [productsListAPIResponse]);

  const columnConfigSearch = useAppSelector(
    getConfigByTableKey('chatActionSendPrices')
  );
  const columnConfigReview = useAppSelector(
    getConfigByTableKey('chatActionSendPricesEdit')
  );

  const columnConfig =
    view === 'search' ? columnConfigSearch : columnConfigReview;

  const [showTooltip, setShowTooltip] = useState(true);

  const getRowCellDataMap = (data: ProductsList[]) => {
    return data.map((product, index) => {
      let isSelected = false;
      selectedOptions?.forEach((selectedProduct) => {
        if (selectedProduct?.id === product?.id) {
          isSelected = true;
        }
      });

      return {
        skuCode: product?.sku,
        skuCodeSelection: {
          title: product?.sku,
          image: (
            <span
              onClick={() => onCheckUnCheck(product)}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
                cursor: 'pointer',
              }}
            >
              {isSelected ? (
                <COMMS_SVGS.CheckboxChecked />
              ) : (
                <COMMS_SVGS.CheckboxUnchecked />
              )}
            </span>
          ),
          isHyperLink: true,
          navigate: () => {
            // onOpenDrawer(Number(product?.id));
          },
          textOverflowLimit: 50,
        },
        title: {
          text: product?.name,
          promotionId: Number(product?.promotions?.[0]?.promotionCode) || 0,
          textOverflowLimit: 40,
        },
        price: getFormattedAmount(Number(product?.PTR ?? 0) / 100),
        currentPrice: getFormattedAmount(Number(product?.PTR ?? 0) / 100),
        newPrice: (
          <InputField
            initialVal={product?.newPrice}
            onChange={(newVal) => {
              updatePrice(product?.id, newVal);
            }}
            key={index}
            // extraComponent={
            //   index === 0 && (
            //     <Popup
            //       arrow={true}
            //       open={showTooltip}
            //       trigger={<></>}
            //       contentStyle={{ display: 'flex', flexDirection: 'column' }}
            //     >
            //       <span>Selling Price</span>
            //       <span>Input your selling price and select the indicator</span>
            //       <button onClick={() => setShowTooltip(false)}>Done</button>
            //     </Popup>
            //   )
            // }
          />
        ),
        margin: product?.margin
          ? Math.ceil(
              parseFloat(
                product?.margin?.slice(0, product?.margin?.length - 1)
              ) * 100
            ) /
              100 +
            '%'
          : '-',
        moq: product?.minOrderQty,
        mrp: getFormattedAmount(product?.MRP / 100),
        action: (
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <COMMS_SVGS.DeleteIcon
              style={{
                marginLeft: 8,
                cursor: 'pointer',
                color: colors.persianRed.color,
              }}
              width={22}
              onClick={() => onCheckUnCheck(product)}
            />
          </div>
        ),
      };
    });
  };

  const checkboxData = {
    checkboxIcon:
      selectedOptions?.length > 0
        ? selectedOptions?.length ===
          productsListAPIResponse?.data?.products?.length
          ? COMMS_SVGS.CheckboxCheckedSVG
          : COMMS_SVGS.CheckboxNeutralSVG
        : COMMS_SVGS.CheckboxUncheckedSVG,
    handleCheckboxClick: () => {
      if (selectedOptions?.length !== 0) {
        setSelectedOptions([]);
      } else {
        setSelectedOptions(listOptions);
      }
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    () => {},
    checkboxData
  );

  return (
    <Drawer
      open={actionDrawer?.open}
      onClose={onCloseActionDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '70%', overflowX: 'hidden', zIndex: 999999 },
      }}
      id="chat-drawer-root"
    >
      <div className="header">
        <div className="title">
          <span className="heading" style={theme.fontConfig.regular}>
            {actionDrawer?.type + ` to`}
          </span>
          <span className="sub-heading" style={theme.fontConfig.semiBold}>
            <Avatar size="x_mini" title={channelName} id={id} emoji={emojiId} />
            {` ${channelName}`}
          </span>
        </div>
        <img
          src={SHARED_SVGS.HoverActive}
          onClick={onCloseActionDrawer}
          style={{ cursor: 'pointer' }}
          alt=""
        />
      </div>
      <div className="divider" />
      <div className="contents">
        {renderTopSection()}
        <div
          className="list"
          style={{
            paddingLeft: 0,
            paddingRight: 0,
            paddingTop: 14,
            paddingBottom: 14,
          }}
        >
          {renderTable()}
        </div>
        {selectedOptions.length > 0 && renderFooter()}
      </div>
    </Drawer>

    // <ChatDrawer
    //   isOpen={actionDrawer?.open}
    //   onCloseDrawer={onClosePriceDrawer}
    //   search={{
    //     searchKey,
    //     onSearch: (text) => setSearchKey(text),
    //     placeholder: 'Search SKU, Product Name',
    //     suggestions: suggestions,
    //   }}
    //   headingText={actionDrawer?.type}
    //   list={listOptions}
    //   selectedOptions={selectedOptions}
    //   renderItem={(item, isSelected, isReview) => (
    //     <ChatActionProductCard
    //       product={item}
    //       isSelected={isSelected}
    //       onCheckUnCheck={onCheckUnCheck}
    //       isReview={isReview}
    //       updatePrice={updatePrice}
    //     />
    //   )}
    //   noteOptions={NOTE_OPTIONS}
    //   actionNote={note}
    //   setActionNote={setNote}
    //   publishMessage={() =>
    //     publishMessage(MessageType.PRICE_LIST, messageData, note)
    //   }
    //   isLoading={productsListAPIResponse?.isLoading}
    //   emptyStateMessage={'No products to list'}
    // />
  );
};

const InputField = ({ initialVal, onChange }) => {
  const [val, setVal] = useState(initialVal);

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'flex-end',
      }}
    >
      <div
        style={{
          display: 'flex',
          borderRadius: 4,
          borderWidth: 1,
          borderColor: colors.steelBlue.opacity50,
          borderStyle: 'solid',
          width: 110,
        }}
      >
        <div
          style={{
            display: 'flex',
            padding: 8,
          }}
        >
          {`₹ `}
          <input
            style={{
              border: 'none',
              textAlign: 'right',
              width: '100%',
              background: 'inherit',
            }}
            onChange={(e) => {
              if (!isNaN(Number(e?.target.value))) {
                setVal(e?.target.value);
              }
            }}
            onBlur={() => {
              if (!isNaN(Number(val))) {
                onChange(val);
              }
            }}
            value={val}
          />
        </div>
        {/* <div
          style={{
            borderLeft: '1px solid ' + colors.steelBlue.opacity50,
          }}
        />
        <div style={{ display: 'flex' }}>
          <span
            style={{ display: 'flex', cursor: 'pointer', alignItems: 'center' }}
            onClick={() => setVal((Number(val) + 1)?.toFixed(2))}
          >
            <COMMS_SVGS.UpArrowGrey width={20} />
          </span>
          <span
            style={{ display: 'flex', cursor: 'pointer', alignItems: 'center' }}
            onClick={() => setVal((Number(val) - 1)?.toFixed(2))}
          >
            <COMMS_SVGS.DownArrowGrey width={20} />
          </span>
        </div> */}
      </div>
    </div>
  );
};
