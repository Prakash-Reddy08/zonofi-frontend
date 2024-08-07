import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  colors,
  ThemeContext,
  AllInclusiveTable,
  CustomPopUp,
  Tag,
  KeyboardItemMetaData,
  scrollToItem,
  KeyboardAction,
  getTagItem,
  fontConfig,
  SHARED_SVGS,
} from '@zonofi/shared';
import {
  ColumnKey,
  ColumnConfig,
  useAppSelector,
  ProductVariants,
  getActivePOOrderLines,
  POLineData,
  SchemeTypes,
  getSearchActive,
  EditLineData,
  useGetLoggedInUserType,
  CategoryFilterItem,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  OfferTooltip,
  ProtectedTouchableOpacity,
} from '@zonofi/seller-design-system';
import {
  useGetIsUserPermitted,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';
import { getFormattedAmount, titleTruncate } from '@zonofi/common';
import Checkbox from '@mui/material/Checkbox';
import './product-list.scss';
export interface ProductsListProps {
  data: ProductVariants[];
  onOpenDrawer: (id: number) => void;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  selectedRows: any[];
  setSelectedRows: (row: any) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig> | undefined;
  orderData?: EditLineData[];
  setOrderData?: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData,
    poFileLineId?: string,
    addMultipleLines?: EditLineData[],
    fromAddProduct?: boolean
  ) => void;
  editOrder?: boolean;
  onClickEdit?: (id: number) => any;
  onClickDisableEnable?: (selectedProductId: number) => any;
  addingProductToOrder?: boolean;
  categoryEdit?: boolean;
  categoryActionType?: string;
  onSelect?: (selectedProduct: ProductVariants) => any;
}

export const ProductsList: React.FC<ProductsListProps> = ({
  data,
  onOpenDrawer,
  selectedIds,
  setSelectedIds,
  setSortBy,
  sortDirection,
  setSortDirection,
  selectedRows,
  setSelectedRows,
  columnConfig,
  orderData,
  setOrderData,
  editOrder = false,
  onClickEdit,
  onClickDisableEnable,
  addingProductToOrder,
  categoryEdit,
  categoryActionType,
  onSelect,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [openLock, setOpenLock] = useState({
    open: false,
    id: 0,
  });

  const [keyboardItemMetaData, setKeyboardItemMetaData] =
    useState<KeyboardItemMetaData>({
      keyboardAction: KeyboardAction.null,
      keyboardCallback: () => {},
      keyboardActiveIndex: -1,
      itemIndex: -1,
    });
  const containerRef = useRef<any>(null);
  const listItemRefs = useRef<any[]>([]);
  const isSearchActive = useAppSelector(getSearchActive);
  const loggedInUserType = useGetLoggedInUserType();
  const isUserPermittedToCreateOrder = useGetIsUserPermitted(['order_write']);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number>();

  const handleKeyDown = (event: KeyboardEvent) => {
    // Product list handler
    const container = containerRef.current;

    if (container) {
      let newCurrentIndex = keyboardItemMetaData.keyboardActiveIndex;
      if (event.shiftKey && event.code === 'Tab') {
        event.preventDefault();
        if (keyboardItemMetaData.keyboardActiveIndex !== 0) {
          newCurrentIndex = Math.max(
            keyboardItemMetaData.keyboardActiveIndex - 1,
            -1
          );
          setKeyboardItemMetaData((prevState) => {
            return {
              ...prevState,
              keyboardActiveIndex: newCurrentIndex,
              keyboardAction: KeyboardAction.null,
            };
          });
          scrollToItem(containerRef, listItemRefs, newCurrentIndex);
        }
      } else if (event.key === 'Tab') {
        event.preventDefault();
        newCurrentIndex = Math.min(
          keyboardItemMetaData.keyboardActiveIndex + 1,
          (data?.length ?? 0) - 1
        );
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardActiveIndex: newCurrentIndex,
            keyboardAction: KeyboardAction.null,
          };
        });
        scrollToItem(containerRef, listItemRefs, newCurrentIndex);
      } else if (event.code === 'Enter') {
        event.preventDefault();
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardAction: KeyboardAction.Enter,
          };
        });
      } else if (event.code === 'Delete') {
        event.preventDefault();
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardAction: KeyboardAction.Delete,
          };
        });
      }
    }
  };

  useEffect(() => {
    if (!isSearchActive && loggedInUserType !== 'principal') {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [data, keyboardItemMetaData, isSearchActive]);

  const keyboardCallback = (keyCombination: string, itemIndex: number) => {
    if (keyCombination === 'escape' || keyCombination === 'delete') {
      setKeyboardItemMetaData((prevState) => {
        return {
          ...prevState,
          keyboardAction: KeyboardAction.null,
        };
      });
    }
    scrollToItem(
      containerRef,
      listItemRefs,
      keyboardItemMetaData.keyboardActiveIndex
    );
  };

  useEffect(() => {
    setKeyboardItemMetaData((prevState) => {
      return {
        ...prevState,
        keyboardCallback: keyboardCallback,
        keyboardActiveIndex: 0,
      };
    });
  }, []);
  const renderLock = (id: number) => (
    <CustomPopUp
      icon={
        <Icon
          name="locked"
          type="fontisto"
          size={16}
          color={openLock?.open && openLock?.id === id ? '#4481B4' : '#D8534E'}
          style={{ marginBottom: 3 }}
        />
      }
      open={openLock?.open && openLock?.id === id}
      onOpen={() => setOpenLock({ open: true, id })}
      onClose={() => setOpenLock({ open: false, id: 0 })}
      arrow={true}
      color={'#9399B0'}
      event={'hover'}
      content={
        <span
          style={{
            color: '#fff',
            fontSize: '16px',
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          Locked for Order
        </span>
      }
      padding={'10px'}
      border={{
        borderRadius: 3,
      }}
    />
  );

  const renderItems = (
    itemsList: CategoryFilterItem[],
    item: ProductVariants,
    key: string,
    truncate: number,
    maxLimit: number
  ) => {
    let limit = maxLimit;
    if (item?.id === selectedCategoryId) {
      limit = itemsList?.length;
    }
    return (
      <div>
        {itemsList?.length > 0 ? (
          <div className="product-list-flex-row product-list-align-flex-start">
            {itemsList && (
              <div
                className="product-list-flex-row product-list-align-center-contet-space-btn"
                style={{
                  width: 200,
                }}
              >
                <div
                  className="product-list-flex-row-flex-center"
                  style={{
                    width: 'auto',
                  }}
                >
                  <div
                    className="product-list-flex-row"
                    style={{
                      height: 'auto',
                      flexWrap: 'wrap',
                      width: 'auto',
                      maxWidth: 200,
                    }}
                  >
                    {itemsList
                      ?.slice(0, limit)
                      .map(
                        (item: any) =>
                          item &&
                          getTagItem(
                            item[key],
                            truncate,
                            theme?.enableEdit,
                            false,
                            () => null
                          )
                      )}
                  </div>
                  {itemsList?.length > maxLimit && (
                    <div
                      onClick={() => {
                        setSelectedCategoryId(
                          selectedCategoryId === item?.id ? 0 : item?.id
                        );
                      }}
                      className="product-list-align-center-justify-center"
                      style={{
                        minWidth: '25px',
                      }}
                    >
                      {selectedCategoryId === item?.id ? (
                        <Icon
                          type={'antdesign'}
                          name={'caretup'}
                          size={14}
                          color={'#A7C7EC'}
                          style={{ marginLeft: -15, zIndex: 58597 }}
                        />
                      ) : (
                        <div
                          style={{
                            borderColor: theme.enableEdit
                              ? colors.manatee.color
                              : 'transparent',
                            borderStyle: 'solid',
                            borderWidth: '1px',
                            borderRadius: '4px',
                            backgroundColor: theme.enableEdit
                              ? 'rgb(33, 34, 43)'
                              : '#4481B41A',
                          }}
                        >
                          <span
                            style={{
                              fontSize: '13px',
                              padding: '3px',
                              ...fontConfig.default.regular,
                              color: theme.enableEdit
                                ? colors.white.color
                                : '#4481B4',
                            }}
                          >
                            {`+ ${itemsList?.length - maxLimit}`}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <span
            style={{
              color: theme.enableEdit ? theme.input.label : '#4481B4',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: '16px',
            }}
          >
            -
          </span>
        )}
      </div>
    );
  };

  const getProductTitle = (
    name: string,
    isActiveForOrder: boolean,
    id: number
  ) => (
    <div className="product-list-flex-row product-list-align-center">
      <p
        style={{
          color:
            loggedInUserType === 'cfa'
              ? isActiveForOrder
                ? theme.text.primary
                : '#808285'
              : theme.text.primary,
          fontFamily: theme.fontConfig.regular.fontFamily,
          padding: 0,
          margin: 0,
          marginBottom: 3,
          marginRight: 5,
        }}
        id="generic-table-cell-text"
      >
        {name}
      </p>
      {!isActiveForOrder && loggedInUserType === 'cfa' && renderLock(id)}
    </div>
  );

  const getTag = (text: string, image: string, index: number) => {
    return (
      <Tag
        key={index}
        variant="small"
        style={{
          text: theme.text.primary,
          borderColor: theme.disabledButton.background,
          backgroundColor: theme.primary,
          borderRadius: 4,
        }}
        label={text}
        iconLeft={
          <img
            alt=""
            src={image}
            style={{
              alignSelf: 'center',
              height: '10px',
              width: '10px',
              padding: '3px',
            }}
          />
        }
      />
    );
  };

  const orderLines = useAppSelector(getActivePOOrderLines);

  const getRowCellDataMap = (data: ProductVariants[]) => {
    return data.map((product, index) => {
      const productInACart =
        orderLines.find(
          (x: POLineData) => Number(x?.productVariantId) === product?.id
        )?.quantity || 0;

      const productInOrder = orderData?.find(
        (line) => line?.productVariantId === product?.id
      );
      const promotion = product.promotions && product.promotions[0];

      let allOffers = [
        ...(product?.promotions ?? []),
        ...(product?.collections ?? []),
      ];

      if (product.isSpecial) {
        // allOffers = ['isSpecial', ...allOffers];
      }

      const additionalOffers = allOffers.slice(2);

      //@ts-ignore
      const disc = Number(product?.promotions[0]?.discount);
      //@ts-ignore
      const discType = product?.promotions[0]?.promotionType;
      const cfaId = product?.cfas ? product?.cfas[0]?.cfaId : '';
      const isActiveForOrder = product?.isActiveForOrderCfaIds
        ? product?.isActiveForOrderCfaIds?.includes(cfaId)
        : true;

      let discountedPrice;
      if (disc) {
        const orgPrice = product?.price / 100;
        const discAmt = (orgPrice / 100) * disc;
        discountedPrice = orgPrice - discAmt;
      }

      const onCheckBoxClick = () => {
        if (selectedIds?.includes(product?.productVariantId)) {
          setSelectedIds(
            selectedIds.filter((x) => x !== product?.productVariantId)
          );
        } else {
          setSelectedIds([...selectedIds, product?.productVariantId]);
        }
      };

      const isCheckBoxChecked =
        categoryActionType &&
        categoryActionType === 'remove' &&
        product?.categories?.length === 0
          ? true
          : selectedIds?.includes(product?.productVariantId)
          ? true
          : false;
      const isCheckBoxDisabled =
        categoryActionType &&
        categoryActionType === 'remove' &&
        product?.categories?.length === 0
          ? true
          : false;
      return {
        id: product.id,
        skuCode: categoryEdit
          ? {
              title: product.sku,
              image: (
                <Checkbox
                  size="small"
                  onClick={() => onCheckBoxClick()}
                  disabled={isCheckBoxDisabled}
                  checked={isCheckBoxChecked}
                  style={{ paddingLeft: '5px' }}
                />
              ),
              isHyperLink: true,
              navigate: () => {
                onOpenDrawer(Number(product?.id));
              },
              textOverflowLimit: 50,
            }
          : product.sku,
        skuCodeSelection: {
          title: product.sku,
          image: (
            <ProtectedTouchableOpacity
              permissions={['order_write']}
              onPress={() => {
                if (editOrder) {
                  if (!productInOrder) {
                    if (selectedIds?.includes(product?.id)) {
                      setSelectedIds(
                        selectedIds.filter((x) => x !== product?.id)
                      );
                      setSelectedRows(
                        selectedRows.filter((x) => x?.id !== product?.id)
                      );
                    } else {
                      setSelectedIds([...selectedIds, product?.id]);
                      setSelectedRows([...selectedRows, product]);
                    }
                  }
                } else if (productInACart === 0) {
                  if (selectedIds?.includes(product?.id)) {
                    setSelectedIds(
                      selectedIds.filter((x) => x !== product?.id)
                    );
                    setSelectedRows(
                      selectedRows.filter((x) => x?.id !== product?.id)
                    );
                  } else {
                    setSelectedIds([...selectedIds, product?.id]);
                    setSelectedRows([...selectedRows, product]);
                  }
                }
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
            >
              <img
                alt=""
                src={
                  editOrder
                    ? !productInOrder
                      ? selectedIds?.includes(product?.id)
                        ? SVGS.Checked
                        : SVGS.DefaultCheck
                      : SVGS.DefaultCheck
                    : productInACart === 0
                    ? selectedIds?.includes(product?.id)
                      ? SVGS.Checked
                      : SVGS.DefaultCheck
                    : SVGS.DefaultCheck
                }
                style={{
                  height: '15px',
                  width: '15px',
                }}
              />
            </ProtectedTouchableOpacity>
          ),
          isHyperLink: true,
          navigate: () => {
            onOpenDrawer(Number(product?.id));
          },
          textOverflowLimit: 50,
        },
        productTitle: [
          product?.name && !_.isEmpty(product?.name) ? (
            product?.name?.length < 30 ? (
              getProductTitle(product?.name, isActiveForOrder, product?.id)
            ) : (
              <div className="product-list-flex-row product-list-align-center">
                <CustomPopUp
                  icon={
                    <p
                      style={{
                        color:
                          loggedInUserType === 'cfa'
                            ? isActiveForOrder
                              ? theme.text.primary
                              : '#808285'
                            : theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        padding: 0,
                        margin: 0,
                        marginBottom: 3,
                        marginRight: 5,
                      }}
                      id="generic-table-cell-text"
                    >
                      {titleTruncate(product.name ?? '-', 20)}
                    </p>
                  }
                  arrow={true}
                  color={'#9399B0'}
                  event={'hover'}
                  content={
                    <span
                      style={{
                        color: '#fff',
                        fontSize: '16px',
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      }}
                      id="generic-table-cell-text"
                    >
                      {product?.name}
                    </span>
                  }
                  padding={'10px'}
                  border={{
                    borderRadius: 3,
                  }}
                />
                {!isActiveForOrder &&
                  loggedInUserType === 'cfa' &&
                  renderLock(product?.id)}
              </div>
            )
          ) : (
            '-'
          ),
          !_.isEmpty(allOffers) ? (
            <div
              className="product-list-flex-row"
              style={{
                marginLeft: -4,
              }}
            >
              {allOffers.slice(0, 2).map((item, index) => {
                if (_.isString(item)) {
                  return item === 'isSpecial'
                    ? getTag('Special Product', SVGS.Special, index)
                    : item?.toLowerCase() === 'new'
                    ? getTag(
                        item,
                        item?.toLowerCase() === 'new' ? SVGS.New : SVGS.Folder,
                        index
                      )
                    : null;
                } else
                  return (
                    <OfferTooltip
                      variant={
                        item?.promotionType === SchemeTypes.BUYXGETY
                          ? 'Free Product'
                          : 'Discount'
                      }
                      text={
                        item?.promotionType === SchemeTypes.BUYXGETY
                          ? `Buy ${item?.minQtyASC} Qty, get ${item?.freeQtyASC} free`
                          : `Buy ${item?.minQtyASC} Qty, get ${item?.discount} % off`
                      }
                      promotionId={item?.id}
                    />
                  );
              })}
              {!_.isEmpty(additionalOffers) ? (
                <CustomPopUp
                  icon={
                    <p
                      style={{
                        fontSize: 14,
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        padding: 0,
                        margin: 0,
                        marginBottom: 3,
                        cursor: 'pointer',
                      }}
                    >
                      {`+ ${additionalOffers.length}`}
                    </p>
                  }
                  event="hover"
                  content={
                    <div className="product-list-flex-row">
                      {additionalOffers.map((item, index) => {
                        if (_.isString(item)) {
                          return getTag(
                            item,
                            item === 'New' ? SVGS.New : SVGS.Folder,
                            index
                          );
                        } else {
                          return (
                            <OfferTooltip
                              variant={
                                item?.promotionType === SchemeTypes.BUYXGETY
                                  ? 'Free Product'
                                  : 'Discount'
                              }
                              promotionId={item?.id}
                            />
                          );
                        }
                      })}
                    </div>
                  }
                />
              ) : null}
            </div>
          ) : null,
        ],
        status: (
          <Tag
            style={{
              backgroundColor: product.enabled
                ? theme.status.background.success
                : theme.status.background.danger,
              text: product.enabled
                ? theme.status.success
                : theme.status.danger,
              borderColor: colors.transparent.color,
              borderRadius: 4,
            }}
            label={product.enabled ? 'ACTIVE' : 'INACTIVE'}
            borderless={true}
            letterSpacing={true}
          />
        ),
        scheme: promotion?.promotion ?? '-',
        pts: (
          <div className="product-list-pts-wrapper">
            {!_.isNaN(disc) && discType !== 'buy_x_get_y_free' ? (
              <>
                <span>
                  {getFormattedAmount(Number(discountedPrice?.toFixed(2)) ?? 0)}
                </span>
                <span
                  className="product-list-striked-text"
                  style={{
                    color: theme.details.subheader,
                  }}
                >
                  {getFormattedAmount((product.price ?? 0) / 100)}
                </span>
              </>
            ) : (
              <span>{getFormattedAmount((product.price ?? 0) / 100)}</span>
            )}
          </div>
        ),
        categories: (
          <div
            className="product-list-flex-row product-list-align-center product-list-align-flex-start"
            style={{
              position: 'relative',
              zIndex: 0,
              maxWidth: '200px',
            }}
          >
            {renderItems(
              product?.categories ?? [],
              product,
              'categoryName',
              20,
              2
            )}
          </div>
        ),
        ptr: getFormattedAmount((product.PTR ?? 0) / 100),
        currentStock: product.stock ?? '-',
        cfaInventory: '-',
        margin: product?.margin ? (
          <div>
            <span style={{ color: '#24118A' }}>
              {product?.PTR &&
                getFormattedAmount((product?.PTR - product?.price) / 100)}
            </span>
            {!_.isNaN(disc) && (
              <span
                className="product-list-notStriked-text"
                style={{
                  color: theme.details.subheader,
                }}
              >
                {Math.ceil(
                  parseFloat(
                    product?.margin?.slice(0, product?.margin?.length - 1)
                  ) * 100
                ) /
                  100 +
                  '%'}
              </span>
            )}
          </div>
        ) : (
          '-'
        ),
        // product?.margin ?
        //   Math.ceil(
        //     parseFloat(product?.margin?.slice(0, product?.margin?.length - 1)) *
        //     100
        //   ) / 100 + '%' : '-',
        packSize: product.packSize ?? '1',
        taxCategory: product.taxCategory.name,
        addToCart: {
          ...product,
          keyboardItemMetaData: { ...keyboardItemMetaData, itemIndex: index },
          defaultMOQ:
            product?.minOrderQty ?? product?.promotions?.[0]?.minQtyASC,
        },
        addToOrder: {
          product: product,
          productInOrder: productInOrder,
          showDelete: orderData && orderData?.length > 1,
          setOrderData: setOrderData,
          editable: true,
          fromAddProduct: true,
          addingProductToOrder: addingProductToOrder,
        },
        select: (
          <div
            style={{
              cursor: 'pointer',
              color: '#32A7E8',
              fontSize: 13,
              textAlign: 'center',
            }}
            onClick={() => onSelect && onSelect(product)}
          >
            <span style={theme.fontConfig.semiBold}>Select</span>
            <Icon
              type="font-awesome5"
              name="arrow-circle-right"
              size={12}
              style={{
                marginLeft: 6,
              }}
              color={'#32A7E8'}
            />
          </div>
        ),
        action: (
          <div className="product-list-flex-row product-list-justify-felx-end">
            <Popup
              trigger={
                <span
                  style={{
                    color: '#9295a5',
                    fontSize: '24px',
                    cursor: 'pointer',
                  }}
                >
                  &#8942;
                </span>
              }
              position={['bottom right']}
              on={['click']}
              closeOnDocumentClick
              nested
            >
              <div className="product-list-popup-container">
                <div
                  className="product-list-padding-row"
                  onClick={() => onClickEdit && onClickEdit(product?.id)}
                >
                  <span
                    style={{
                      fontSize: '16px',
                      color: theme.text.primary,
                      ...theme.fontConfig.regular,
                    }}
                    id="generic-table-cell-text"
                  >
                    Edit
                  </span>
                </div>
                <div
                  className="product-list-padding-row"
                  onClick={() =>
                    onClickDisableEnable && onClickDisableEnable(product?.id)
                  }
                >
                  <span
                    style={{
                      fontSize: 16,
                      color: theme.text.primary,
                      ...theme.fontConfig.regular,
                    }}
                    id="generic-table-cell-text"
                  >
                    {`${product?.enabled ? 'Disable' : 'Enable'}`}
                  </span>
                </div>
              </div>
            </Popup>
          </div>
        ),
      };
    });
  };

  const getCheckBoxIcon = () => {
    if (selectedIds?.length > 0) {
      if (selectedIds?.length === data?.length) {
        return SVGS.Checked;
      } else if (
        categoryEdit &&
        categoryActionType &&
        categoryActionType === 'remove'
      ) {
        if (
          data
            ?.filter(
              (x: ProductVariants) =>
                x?.categories && x?.categories?.length > 0 && x
            )
            ?.map((x: any) => x?.id)?.length === selectedIds?.length
        ) {
          return SVGS.Checked;
        }
      }
    }
    return SVGS.DefaultCheck;
  };

  const checkboxData = {
    checkboxIcon: getCheckBoxIcon(),
    // selectedIds?.length > 0
    //   ? selectedIds?.length === data?.length
    //     ? SVGS.Checked
    //     : SVGS.Neutral
    //   : SVGS.DefaultCheck,
    handleCheckboxClick: () => {
      if (editOrder) {
        const temp = data
          ?.filter((x: ProductVariants) => !x?.productInOrder && x?.id)
          ?.map((x: any) => x?.id);
        const tempRow = data?.filter(
          (x: ProductVariants) => !x?.productInOrder && x?.id
        );

        if (selectedIds?.length !== 0) {
          setSelectedIds([]);
          setSelectedRows([]);
        } else {
          setSelectedIds(temp);
          setSelectedRows(tempRow);
        }
      } else if (
        categoryEdit &&
        categoryActionType &&
        categoryActionType === 'remove'
      ) {
        const temp = data
          ?.filter(
            (x: ProductVariants) =>
              x?.categories && x?.categories?.length > 0 && x
          )
          ?.map((x: any) => x?.id);
        if (selectedIds?.length !== 0) {
          setSelectedIds([]);
        } else {
          setSelectedIds(temp);
        }
      } else {
        const temp = data
          ?.filter((x: ProductVariants) => x?.productInCart === 0 && x?.id)
          ?.map((x: any) => x?.id);
        const tempRow = data?.filter(
          (x: ProductVariants) => x?.productInCart === 0 && x?.id
        );
        if (selectedIds?.length !== 0) {
          setSelectedIds([]);
          setSelectedRows([]);
        } else {
          setSelectedIds(temp);
          setSelectedRows(tempRow);
        }
      }
    },
  };

  // if (!isUserPermittedToCreateOrder) {
  //   const newColumnConfigKeyValue: ColumnConfig = {
  //     ...columnConfig.skuCodeSelection,
  //     isCheckboxField: false,
  //   };
  //   const columnKey: CustomerProductColumnKey = 'skuCodeSelection';
  //   columnConfig[columnKey] = newColumnConfigKeyValue;
  // }

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    onOpenDrawer,
    checkboxData
  );

  const tableParams = useMemo(() => {
    if (loggedInUserType === 'principal') {
      return {
        containerRef: null,
        currentActiveIndex: -1,
        listItemRefs: undefined,
      };
    }
    return {
      containerRef: containerRef,
      currentActiveIndex: keyboardItemMetaData.keyboardActiveIndex,
      listItemRefs: listItemRefs,
    };
  }, [containerRef, keyboardItemMetaData, listItemRefs, loggedInUserType]);

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(data ?? [])}
      containerRef={tableParams.containerRef}
      currentActiveIndex={tableParams.currentActiveIndex}
      listItemRefs={tableParams.listItemRefs}
      wrapperClassName="fixActionColumn"
      showFixedColumnShadow={onSelect && true}
      headerPaddingLeft={onSelect && 32}
      rowPaddingLeft={onSelect && 32}
    />
  );
};

export default ProductsList;
