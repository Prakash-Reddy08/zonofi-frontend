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
  getFormattedAmount,
} from '@zonofi/shared';
import {
  PriceListMessageItem,
  ProductVariants,
  dispatch,
  getChatActionDrawer,
  getConfigByTableKey,
  getCurrentChannel,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { Drawer } from '@mui/material';
import { Avatar } from '../../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { ViewVariant } from './chat-drawer';
import { TextInput } from '../../text-input';
import { useReactTableCell } from '@zonofi/seller-utilities';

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
  const { id, channelName, emojiId } = currentChannel || {};
  const [addNoteToggle, setAddNoteToggle] = useState(false);
  const [selectedNote, setSelectedNote] = useState('');
  const [view, updateView] = useState<ViewVariant>('search');

  const [listOptions, setListOptions] = useState<ProductVariants[]>([]);
  const [searchKey, setSearchKey] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<ProductVariants[]>([]);
  const [note, setNote] = useState('');
  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const [productsListAPI, productsListAPIResponse] =
    useGetProductsListMutation();

  const messageData = useMemo(() => {
    return selectedOptions.map((product) => {
      const {
        id,
        price,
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
        price,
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
    setSelectedOptions(
      selectedOptions?.map((product) => {
        if (product?.id === productId) {
          return {
            ...product,
            price: Number((Number(newPrice) * 100)?.toFixed(2)),
          };
        } else {
          return product;
        }
      })
    );
  };

  const onCheckUnCheck = (item: ProductVariants) => {
    console.log(item);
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
              Review and send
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
        return productsListAPIResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : productsListAPIResponse?.data?.products?.length === 0 ? (
          <span style={{ ...theme.fontConfig.regular }}>No Products Found</span>
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(listOptions ?? [])}
          />
        );
      case 'review':
        return null;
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
                    {selectedNote === 'custom' && (
                      <TextInput
                        className={'custom-note'}
                        rows={3}
                        initialText={note}
                        onInputChange={setNote}
                        placeholder="Add Note..."
                      />
                    )}
                  </div>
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
                {actionDrawer?.type}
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
        params: {},
        body: {
          searchKey: searchKey,
        },
      });
    }
  }, [actionDrawer?.open, searchKey]);

  useEffect(() => {
    if (productsListAPIResponse?.isSuccess && productsListAPIResponse?.data) {
      const productsData = productsListAPIResponse?.data?.products?.map(
        ({ productVariants }) => productVariants[0]
      );
      setListOptions(productsData);
    }
  }, [productsListAPIResponse]);

  const columnConfig = useAppSelector(
    getConfigByTableKey('chatActionSendPrices')
  );

  const getRowCellDataMap = (data: ProductVariants[]) => {
    return data.map((product) => {
      let isSelected = false;
      selectedOptions?.forEach((selectedProduct) => {
        if (selectedProduct?.id === product?.id) {
          isSelected = true;
        }
      });

      return {
        skuCodeSelection: {
          title: product.sku,
          image: (
            <span
              onClick={() => {
                if (selectedOptions?.includes(product)) {
                  setSelectedOptions(
                    selectedOptions.filter((x) => x?.id !== product?.id)
                  );
                } else {
                  setSelectedOptions([...selectedOptions, product]);
                }
              }}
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
        price: getFormattedAmount(Number(product?.price ?? 0) / 100),
        margin: product?.margin,
        moq: product?.minOrderQty,
        tax: product?.taxCategory?.name,
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    null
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
