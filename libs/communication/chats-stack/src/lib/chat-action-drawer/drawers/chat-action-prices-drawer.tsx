import React, {
  KeyboardEvent,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import {
  MessageType,
  ChatActionViewVariant,
  PriceListMessageItem,
  ProductVariants,
  closeChatActionDrawer,
  SchemeTypes,
  dispatch,
  getAppliedFilters,
  getChatActionDrawer,
  getConfigByTableKey,
  getCurrentChannel,
  getPaginationKey,
  getWorkspaceId,
  updatePaginationKey,
  useAppSelector,
  useGetProductsListMutation,
  ListInputItemOptions,
  useGetCfaProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { Avatar } from '../../avatar';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { TextInput } from '../../text-input';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { isEmpty, isNaN } from 'lodash';
import { DrawerWrapper } from '../drawer-wrapper';
import { getFormattedAmount } from '@zonofi/common';

interface ProductsList extends ProductVariants {
  newPrice?: string;
}

interface ChatActionNoteOption {
  id: string;
  label: string;
}
interface ChatActionPricesDrawerProps {
  publishMessage: (
    type: MessageType,
    data: PriceListMessageItem[],
    text?: string,
    isBot?: boolean,
    onSuccess?: () => void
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
  const [view, updateView] = useState<ChatActionViewVariant>('search');
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);

  const [searchKey, setSearchKey] = useState<string>('');
  const [listOptions, setListOptions] = useState<ProductsList[]>([]);
  const [selectedOptions, setSelectedOptions] = useState<ProductsList[]>([]);
  const [note, setNote] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const [activeRowInput, setActiveRowInput] = useState<number>();

  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [productsListAPI, productsListAPIResponse] =
    useGetCfaProductsListMutation();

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
        isActive: enabled ?? false,
      };
    });
  }, [selectedOptions]);

  const keyboardHandler = (
    actionType: string,
    itemIndex: number,
    event?: KeyboardEvent<HTMLInputElement>
  ) => {
    if (actionType === 'blur') {
      setActiveRowInput(-1);
    } else if (event.shiftKey && event.code === 'Tab') {
      event.preventDefault();
      if (itemIndex === 0) {
        return;
      }
      const nextIndex = itemIndex - 1;
      setActiveRowInput(nextIndex);
    } else if (event.key === 'Tab') {
      event.preventDefault();
      if (itemIndex === selectedOptions?.length - 1) {
        return;
      }
      const nextIndex = itemIndex + 1;
      setActiveRowInput(nextIndex);
    }
  };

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
    dispatch(closeChatActionDrawer());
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
            <div className="search-bar">
              <COMMS_SVGS.Search className="icon" />
              <input
                value={searchKey}
                onChange={(e) => setSearchKey(e?.target?.value)}
                placeholder={'Search SKU, Product Name'}
                style={theme.fontConfig.regular}
              />
            </div>
            {suggestions?.length > 0 && (
              <div className="suggestions">
                <span className="title" style={theme.fontConfig.regular}>
                  Suggestions:
                </span>
                {suggestions?.map((val) => (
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
          <div
            className="review-back"
            style={theme.fontConfig.semiBold}
            onClick={() => updateView('search')}
          >
            <COMMS_SVGS.RightArrow className="arrow" />
            Back
          </div>
        );
      default:
        return null;
    }
  };

  const renderTable = () => {
    switch (view) {
      case 'search':
        return (
          <>
            <div style={{ paddingRight: 10, zIndex: 1 }}>
              <CustomHeader
                left={[]}
                right={['filter', 'pagination']}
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
                filter={{
                  listInputItemOptions: [
                    ListInputItemOptions.activeStatus,
                    ListInputItemOptions.divisions,
                    ListInputItemOptions.cfa,
                    ListInputItemOptions.schemeType,
                  ],
                  sales: true,
                }}
              />
              <AppliedSmartFilterView />
            </div>
            {productsListAPIResponse?.isLoading ? (
              <TableSkeleton columnCount={5} />
            ) : productsListAPIResponse?.isError ||
              productsListAPIResponse?.data?.products?.length === 0 ? (
              <span
                style={{ ...theme.fontConfig.regular, padding: 14, flex: 1 }}
              >
                No Products Found
              </span>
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
                            <COMMS_SVGS.CheckboxChecked
                              style={{ color: theme.secondary }}
                            />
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
                  console.log(
                    MessageType.PRICE_LIST,
                    messageData,
                    note,
                    'I am not here'
                  );
                  publishMessage(
                    MessageType.PRICE_LIST,
                    messageData,
                    note,
                    false
                  );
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
      const selectedDivisions =
        appliedFilters?.listInputItem?.Divisions?.filter(
          (div) => div?.selected
        )?.map((div) => div?.id?.toString());
      const selectedSchemeType = appliedFilters?.listInputItem?.['Scheme Type']
        ?.filter((scheme) => scheme?.selected)
        ?.map((scheme) => scheme?.id?.toString());
      const selectedCfas = appliedFilters?.listInputItem?.CFAs?.filter(
        (cfa) => cfa?.selected
      )?.map((cfa) => cfa?.id?.toString());
      const selectedStatus = appliedFilters?.listInputItem?.['Status ']
        ?.filter((status) => status?.selected)
        ?.map((status) => status?.id?.toString());

      productsListAPI({
        workspaceId: workspaceId,
        params: {
          pageNo: searchKey?.length ? 1 : pageNo,
          pageSize: pageSize,
          ...(customerId ? { customerId: customerId } : {}),
        },
        body: {
          searchKey: searchKey,
          customerId: customerId || '',
          sortDirection: sortDirection,
          sortBy: sortBy,
          includeCfas: true,
          includeDivisions: true,
          divisionIds: selectedDivisions ?? [],
          cfaIds: selectedCfas ?? [],
          statusFilter: (selectedStatus && selectedStatus[0]) ?? '',
          schemeType: selectedSchemeType ?? [],
        },
        dispatchFilter: isEmpty(selectedDivisions) && isEmpty(selectedCfas),
      });
    }
  }, [
    actionDrawer?.open,
    searchKey,
    pageNo,
    pageSize,
    sortBy,
    sortDirection,
    Object.keys(appliedFilters)?.length && appliedFilters,
  ]);

  useEffect(() => {
    if (productsListAPIResponse?.isSuccess && productsListAPIResponse?.data) {
      const productsData = productsListAPIResponse?.data?.products?.map(
        ({ productVariants }) => {
          let returnValue = {
            ...productVariants[0],
          };
          if (productVariants[0]?.PTR) {
            returnValue = {
              ...productVariants[0],
              //@ts-ignore
              newPrice: (productVariants[0]?.PTR / 100)?.toFixed(2),
            };
          }
          return returnValue;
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
                <COMMS_SVGS.CheckboxChecked
                  style={{ color: theme.secondary }}
                />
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
          promotionId: Number(product?.promotions?.[0]?.id) || 0,
          textOverflowLimit: 40,
        },
        price: getFormattedAmount(Number(product?.PTR ?? 0) / 100),
        currentPrice: getFormattedAmount(Number(product?.PTR ?? 0) / 100),
        newPrice: (
          <InputField
            key={index}
            initialVal={product?.newPrice}
            activeRowInput={activeRowInput}
            itemIndex={index}
            keyboardHandler={keyboardHandler}
            onChange={(newVal) => {
              updatePrice(product?.id, newVal);
              keyboardHandler('blur', activeRowInput);
            }}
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

  const selectedInCurrentPage = useMemo(() => {
    let res = 0;
    let selectedCount = 0;
    productsListAPIResponse?.data?.products?.forEach((product) => {
      selectedOptions?.forEach((selProduct) => {
        if (product?.productVariants?.[0]?.id === selProduct?.id) {
          selectedCount += 1;
        }
      });
    });
    if (selectedCount === productsListAPIResponse?.data?.products?.length) {
      res = 1;
    } else if (
      selectedCount !== 0 &&
      selectedCount < productsListAPIResponse?.data?.products?.length
    ) {
      res = 2;
    }
    return res;
  }, [productsListAPIResponse, selectedOptions]);

  const checkboxData = {
    checkboxIcon:
      selectedInCurrentPage === 0
        ? COMMS_SVGS.CheckboxUncheckedSVG
        : selectedInCurrentPage === 1
        ? COMMS_SVGS.CheckboxCheckedSVG
        : COMMS_SVGS.CheckboxNeutralSVG,
    handleCheckboxClick: () => {
      if (selectedInCurrentPage === 0) {
        setSelectedOptions([...selectedOptions, ...listOptions]);
      } else {
        const filteredOptions = selectedOptions?.filter((selProduct) => {
          let res = true;
          productsListAPIResponse?.data?.products?.forEach((product) => {
            if (product?.productVariants?.[0]?.id === selProduct?.id) {
              res = false;
            }
          });
          return res;
        });
        setSelectedOptions([...filteredOptions]);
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
    <DrawerWrapper open={actionDrawer?.open} onClose={onCloseActionDrawer}>
      <div className="chat-drawer-main">
        <div className="header">
          <div className="title">
            <span className="heading" style={theme.fontConfig.regular}>
              {actionDrawer?.type + ` to`}
            </span>
            <span className="sub-heading" style={theme.fontConfig.semiBold}>
              <Avatar size="mini" title={channelName} id={id} emoji={emojiId} />
              {` ${channelName}`}
            </span>
          </div>
          <COMMS_SVGS.CloseCross
            color={colors.gray.primary}
            onClick={onCloseActionDrawer}
            style={{ cursor: 'pointer' }}
          />
        </div>
        <div className="divider" />
        <div className="contents">
          {renderTopSection()}
          <div className="list-container">{renderTable()}</div>
          {selectedOptions.length > 0 && renderFooter()}
        </div>
      </div>
    </DrawerWrapper>
  );
};

const InputField = ({
  initialVal,
  onChange,
  activeRowInput,
  itemIndex,
  keyboardHandler,
}: {
  initialVal: string;
  onChange: (val: string) => any;
  activeRowInput: number;
  itemIndex: number;
  keyboardHandler: (
    actionType: string,
    itemIndex: number,
    e?: KeyboardEvent<HTMLInputElement>
  ) => any;
}) => {
  const [val, setVal] = useState(initialVal);
  const ref = useRef(null);

  useEffect(() => {
    if (activeRowInput === itemIndex) {
      ref.current.focus();
    }
  }, [activeRowInput]);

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
            ref={ref}
            onChange={(e) => {
              if (!isNaN(Number(e?.target.value))) {
                setVal(e?.target.value);
              }
            }}
            onKeyDown={(e) => {
              keyboardHandler('', itemIndex, e);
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
