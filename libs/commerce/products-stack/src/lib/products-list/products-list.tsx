import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { View, TouchableOpacity, Image, Text, StyleSheet } from 'react-native';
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
  CustomSvg,
  globalStyles,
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
import { Hoverable } from 'react-native-web-hover';
import Icon from 'react-native-easy-icon';
import { getFormattedAmount, titleTruncate } from '@zonofi/common';
import { ProductTitleWithImage } from '../product-title-with-image/product-title-with-image';
import './product-list.scss';

export interface ProductsListProps {
  data: ProductVariants[];
  onOpenDrawer: (id: number, productId?: number) => void;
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
  onClickEdit?: (id: number, productId?: number) => any;
  onClickDisableEnable?: (selectedProductId: number, productId: number) => any;
  addingProductToOrder?: boolean;
  categoryEdit?: boolean;
  categoryActionType?: string;
  onSelect?: (selectedProduct: ProductVariants) => any;
  enableProducts?: boolean;
  disableProducts?: boolean;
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
  enableProducts,
  disableProducts,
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

  const [productHover, setProductHover] = useState({
    isHovered: false,
    isPopupOpen: false,
    id: 0,
  });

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

  React.useEffect(() => {
    (window as any).openProductActionToolTip = () => {
      setProductHover({
        ...productHover,
        isPopupOpen: true,
        id: data?.[0]?.productVariantId ?? 0,
      });
    };
  }, []);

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
        <Text
          style={{
            color: '#fff',
            fontSize: 16,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          Locked for Order
        </Text>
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
      <View>
        {itemsList?.length > 0 ? (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'flex-start',
            }}
          >
            {itemsList && (
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: 200,
                }}
              >
                <View
                  style={{
                    alignItems: 'center',
                    flexDirection: 'row',
                    width: 'auto',
                  }}
                >
                  <View
                    style={{
                      flexDirection: 'row',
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
                  </View>
                  {itemsList?.length > maxLimit && (
                    <TouchableOpacity
                      onPress={() => {
                        setSelectedCategoryId(
                          selectedCategoryId === item?.id ? 0 : item?.id
                        );
                      }}
                      style={{
                        minWidth: 25,
                        justifyContent: 'center',
                        alignItems: 'center',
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
                        <View
                          style={[
                            {
                              borderColor: theme.enableEdit
                                ? colors.manatee.color
                                : 'transparent',
                              borderStyle: 'solid',
                              borderWidth: 1,
                              borderRadius: 4,
                              backgroundColor: theme.enableEdit
                                ? 'rgb(33, 34, 43)'
                                : '#4481B41A',
                            },
                          ]}
                        >
                          <Text
                            style={[
                              {
                                fontSize: 13,
                                padding: 3,
                                ...fontConfig.default.regular,
                                color: theme.enableEdit
                                  ? colors.white.color
                                  : '#4481B4',
                              },
                            ]}
                          >
                            {`+ ${itemsList?.length - maxLimit}`}
                          </Text>
                        </View>
                      )}
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            )}
          </View>
        ) : (
          <Text
            style={{
              color: theme.enableEdit ? theme.input.label : '#4481B4',
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
            }}
          >
            -
          </Text>
        )}
      </View>
    );
  };

  const getProductTitle = (
    name: string,
    isActiveForOrder: boolean,
    id: number
  ) => (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <p
        className="primary-font-semibold"
        style={{
          color:
            loggedInUserType === 'cfa'
              ? isActiveForOrder
                ? theme.text.primary
                : '#808285'
              : theme.text.primary,
          fontFamily: theme.fontConfig.regular.fontFamily,
          fontSize: '14px',
          lineHeight: '20px',
          padding: 0,
          margin: 0,
          marginBottom: 3,
          marginRight: 5,
        }}
        id="generic-table-cell-text"
      >
        {_.camelCase(name)}
      </p>
      {!isActiveForOrder && loggedInUserType === 'cfa' && renderLock(id)}
    </View>
  );

  // const getPriceWithMargin = (data: )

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
        fontSize={10}
        label={text}
        iconLeft={
          <Image
            source={{ uri: image }}
            style={{
              alignSelf: 'center',
              height: 10,
              width: 10,
              padding: 3,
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

      return {
        id: product.id,
        productWithImage:
          categoryEdit || enableProducts || disableProducts ? (
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity
                onPress={() => {
                  if (
                    categoryActionType === 'remove' &&
                    product?.categories?.length === 0
                  ) {
                    return;
                  }

                  if (selectedIds?.includes(product?.productVariantId)) {
                    setSelectedIds(
                      selectedIds.filter((x) => x !== product?.productVariantId)
                    );
                    setSelectedRows(
                      selectedRows.filter(
                        (x) => x?.id !== product?.productVariantId
                      )
                    );
                  } else {
                    if (enableProducts && product.enabled) return;
                    if (disableProducts && !product.enabled) return;
                    setSelectedIds([...selectedIds, product?.productVariantId]);
                    setSelectedRows([...selectedRows, product]);
                  }
                }}
                disabled={
                  categoryActionType === 'remove' &&
                  product?.categories?.length === 0
                }
                style={{
                  paddingRight: 20,
                  paddingLeft: 5,
                }}
              >
                <Image
                  source={{
                    uri:
                      enableProducts && product.enabled
                        ? SVGS.CheckboxDisabledNew
                        : disableProducts && !product.enabled
                        ? SVGS.CheckboxDisabledNew
                        : categoryActionType === 'remove' &&
                          product?.categories?.length === 0
                        ? SVGS.CheckBoxGrey
                        : selectedIds?.includes(product?.productVariantId)
                        ? SVGS.Checked
                        : SVGS.DefaultCheck,

                    /**
                         *   ? SVGS.CheckBoxGrey
                          : categoryActionType === 'remove' &&
                            product?.categories?.length === 0
                            ? SVGS.CheckBoxGrey
                            : selectedIds?.includes(product?.productVariantId)
                              ? SVGS.Checked
                              : SVGS.DefaultCheck,
                         */
                  }}
                  style={{
                    height: 16,
                    width: 16,
                  }}
                />
              </TouchableOpacity>
              <ProductTitleWithImage
                product={product}
                onClick={() =>
                  onOpenDrawer(Number(product?.id), Number(product?.productId))
                }
              />
            </View>
          ) : (
            <ProductTitleWithImage
              product={product}
              onClick={() =>
                onOpenDrawer(Number(product?.id), Number(product?.productId))
              }
            />
          ),
        skuCode: categoryEdit
          ? {
              title: product.sku,
              image: (
                <TouchableOpacity
                  onPress={() => {
                    if (selectedIds?.includes(product?.productVariantId)) {
                      setSelectedIds(
                        selectedIds.filter(
                          (x) => x !== product?.productVariantId
                        )
                      );
                    } else {
                      setSelectedIds([
                        ...selectedIds,
                        product?.productVariantId,
                      ]);
                    }
                  }}
                  disabled={
                    categoryActionType &&
                    categoryActionType === 'remove' &&
                    product?.categories?.length === 0
                      ? true
                      : false
                  }
                  style={{
                    paddingRight: 20,
                    paddingLeft: 5,
                  }}
                >
                  <Image
                    source={{
                      uri:
                        categoryActionType &&
                        categoryActionType === 'remove' &&
                        product?.categories?.length === 0
                          ? SVGS.CheckBoxGrey
                          : selectedIds?.includes(product?.productVariantId)
                          ? SVGS.Checked
                          : SVGS.DefaultCheck,
                    }}
                    style={[
                      {
                        height: 15,
                        width: 15,
                      },
                    ]}
                  />
                </TouchableOpacity>
              ),
              isHyperLink: true,
              navigate: () => {
                onOpenDrawer(Number(product?.id), Number(product?.productId));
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
              <Image
                source={{
                  uri: editOrder
                    ? !productInOrder
                      ? selectedIds?.includes(product?.id)
                        ? SVGS.Checked
                        : SVGS.DefaultCheck
                      : SVGS.DefaultCheck
                    : productInACart === 0
                    ? selectedIds?.includes(product?.id)
                      ? SVGS.Checked
                      : SVGS.DefaultCheck
                    : SVGS.DefaultCheck,
                }}
                style={{
                  height: 15,
                  width: 15,
                }}
              />
            </ProtectedTouchableOpacity>
          ),
          isHyperLink: true,
          navigate: () => {
            onOpenDrawer(Number(product?.id), Number(product?.productId));
          },
          textOverflowLimit: 50,
        },
        productTitle: [
          product?.name && !_.isEmpty(product?.name) ? (
            product?.name?.length < 30 ? (
              getProductTitle(product?.name, isActiveForOrder, product?.id)
            ) : (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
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
                        fontSize: '14px',
                        lineHeight: '20px',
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
                    <Text
                      style={{
                        color: '#fff',
                        fontSize: 16,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      }}
                      nativeID="generic-table-cell-text"
                    >
                      {product?.name}
                    </Text>
                  }
                  padding={'10px'}
                  border={{
                    borderRadius: 3,
                  }}
                />
                {!isActiveForOrder &&
                  loggedInUserType === 'cfa' &&
                  renderLock(product?.id)}
              </View>
            )
          ) : (
            '-'
          ),
          !_.isEmpty(allOffers) ? (
            <div
              style={{
                flexDirection: 'row',
                display: 'flex',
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
                        item?.name
                        // item?.promotionType === SchemeTypes.BUYXGETY
                        //   ? `Buy ${item?.minQtyASC} Qty, get ${item?.freeQtyASC} free`
                        //   : `Buy ${item?.minQtyASC} Qty, get ${item?.discount} % off`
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
                    <div
                      style={{
                        flexDirection: 'row',
                        display: 'flex',
                      }}
                    >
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

        scheme: promotion?.promotion ?? 'N.A',
        pts: (
          <View style={styles.ptsWrapper}>
            {!_.isNaN(disc) && discType !== 'buy_x_get_y_free' ? (
              <>
                <Text>
                  {getFormattedAmount(Number(discountedPrice?.toFixed(2)) ?? 0)}
                </Text>
                <Text
                  style={[
                    styles.strikedText,
                    {
                      // color: 'rgba(128,128,128,0.7)'
                      color: theme.details.subheader,
                    },
                  ]}
                >
                  {getFormattedAmount((product.price ?? 0) / 100)}
                </Text>
              </>
            ) : (
              <Text>{getFormattedAmount((product.price ?? 0) / 100)}</Text>
            )}
          </View>
        ),
        categories: (
          <View
            style={{
              maxWidth: 200,
              flexDirection: 'row',
              justifyContent: 'flex-start',
              alignItems: 'center',
            }}
          >
            {renderItems(
              product?.categories ?? [],
              product,
              'categoryName',
              20,
              2
            )}
          </View>
        ),
        ptr: (
          // getFormattedAmount((product.PTR ?? 0) / 100),
          <View style={styles.ptsWrapper}>
            {!_.isNaN(disc) && discType !== 'buy_x_get_y_free' ? (
              <>
                <Text>
                  {getFormattedAmount(Number(discountedPrice?.toFixed(2)) ?? 0)}
                </Text>
                <Text
                  style={[
                    styles.strikedText,
                    {
                      // color: 'rgba(128,128,128,0.7)'
                      color: theme.details.subheader,
                    },
                  ]}
                >
                  {getFormattedAmount((product.price ?? 0) / 100)}
                </Text>
              </>
            ) : (
              <Text>{getFormattedAmount((product.price ?? 0) / 100)}</Text>
            )}
          </View>
        ),
        currentStock: product.stock ?? '-',
        cfaInventory: '-',
        marginPrice: product?.margin ? (
          <View>
            <Text style={styles.marginWrapper}>
              {product?.PTR &&
                getFormattedAmount((product?.PTR - product?.price) / 100)}
            </Text>
            {!_.isNaN(disc) && (
              <Text
                style={[
                  styles.notStrikedText,
                  {
                    // color: 'rgba(128,128,128,0.7)'
                    color: theme.details.subheader,
                  },
                ]}
              >
                {Math.ceil(
                  parseFloat(
                    product?.margin?.slice(0, product?.margin?.length - 1)
                  ) * 100
                ) /
                  100 +
                  '%'}
              </Text>
            )}
          </View>
        ) : (
          '-'
        ),
        priceWithMargin: product?.margin ? (
          <View>
            <Text style={styles.marginWrapper}>
              {product?.PTR &&
                getFormattedAmount((product?.PTR - product?.price) / 100)}
            </Text>
            {!_.isNaN(disc) && (
              <Text
                style={[
                  styles.notStrikedText,
                  {
                    // color: 'rgba(128,128,128,0.7)'
                    color: theme.details.subheader,
                  },
                ]}
              >
                {Math.ceil(
                  parseFloat(
                    product?.margin?.slice(0, product?.margin?.length - 1)
                  ) * 100
                ) /
                  100 +
                  '%'}
              </Text>
            )}
          </View>
        ) : (
          '-'
        ),
        // product?.margin ?
        //   Math.ceil(
        //     parseFloat(product?.margin?.slice(0, product?.margin?.length - 1)) *
        //     100
        //   ) / 100 + '%' : '-',
        packSize: product.packSize ?? '1',
        status: (
          <Tag
            style={{
              // backgroundColor: product.enabled
              //   ? theme.status.background.success
              //   : theme.status.background.danger,
              // text: product.enabled
              //   ? theme.status.success
              //   : theme.status.danger,
              backgroundColor: product.enabled ? '#CCEFE0' : '#F7CFC5',
              text: product.enabled ? '#135439' : '#631805',
              borderColor: colors.transparent.color,
              borderRadius: 4,
              // paddingVertical:4,
              // paddingHorizontal:8,
            }}
            isBold={false}
            label={product.enabled ? 'Enabled' : 'Disabled'}
            borderless={true}
            letterSpacing={false}
            variant="small"
          />
        ),
        taxCategory: product?.taxCategory?.name ?? '-',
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
          <View style={{ flexDirection: 'row', justifyContent: 'flex-end' }}>
            <Popup
              open={
                (productHover?.isHovered || productHover?.isPopupOpen) &&
                product?.productVariantId === productHover?.id
                  ? true
                  : false
              }
              trigger={
                <Hoverable>
                  {({ hovered }) => (
                    <span
                      className="dots_icon"
                      style={{
                        color:
                          hovered || productHover?.isPopupOpen
                            ? '#32A7E8'
                            : '#000',
                        fontSize: 24,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        borderRadius: '4px',
                        justifyContent: 'center',
                        minWidth: '36px',
                        textAlign: 'center',
                        backgroundColor:
                          hovered || productHover?.isPopupOpen
                            ? '#CEEAF9'
                            : 'transparent',
                      }}
                      // onMouseEnter={() => {
                      //   setProductHover({
                      //     ...productHover,
                      //     isHovered: true,
                      //     id: product?.productVariantId ?? 0,
                      //   });
                      // }} // Set hover to true
                      // onMouseLeave={() => {
                      //   setProductHover({
                      //     isPopupOpen: false,
                      //     isHovered: false,
                      //     id: 0,
                      //   });
                      // }} // Set hover to false
                    >
                      &#8942;
                    </span>
                  )}
                </Hoverable>
              }
              position={['bottom right']}
              on={['click']}
              closeOnDocumentClick
              nested
              onOpen={() => {
                setProductHover({
                  ...productHover,
                  isPopupOpen: true,
                  id: product?.productVariantId ?? 0,
                });
              }} // Set popup open state to true
              onClose={() => {
                setProductHover({
                  isHovered: false,
                  isPopupOpen: false,
                  id: 0,
                });
              }} // Set popup open state to false
            >
              <View style={styles.popupContainer}>
                <Hoverable>
                  {({ hovered }) => (
                    <TouchableOpacity
                      style={[
                        {
                          backgroundColor: hovered ? '#EBF6FD' : 'white',
                          flexDirection: 'row',
                          alignItems: 'center',
                        },
                        styles.paddingRow,
                      ]}
                      // onPress={() => onClickEdit && onClickEdit(product?.id)}
                      onPress={() => {
                        onClickEdit &&
                          onClickEdit(product?.id, product?.productId);
                        // setIsPopupOpen(false); // Close popup after clicking
                      }}
                    >
                      <Image
                        resizeMode="contain"
                        source={{ uri: SHARED_SVGS.EditPencilBlack }}
                        style={{
                          height: 20,
                          width: 20,
                          marginRight: 12,
                        }}
                      />
                      <Text
                        style={[
                          {
                            fontSize: 16,
                            color: theme.text.primary,
                            ...theme.fontConfig.regular,
                          },
                        ]}
                      >
                        Edit
                      </Text>
                    </TouchableOpacity>
                  )}
                </Hoverable>
                <div className="product-list-scheme-view">
                  <Hoverable>
                    {({ hovered }) => (
                      <TouchableOpacity
                        style={[
                          {
                            backgroundColor: hovered ? '#EBF6FD' : 'white',
                            flexDirection: 'row',
                            alignItems: 'center',
                          },
                          styles.paddingRow,
                        ]}
                        // onPress={() => onClickEdit && onClickEdit(product?.id)}
                        onPress={() => {
                          onClickEdit &&
                            onClickEdit(product?.id, product?.productId);
                          // setIsPopupOpen(false); // Close popup after clicking
                        }}
                      >
                        <CustomSvg
                          svg={SHARED_SVGS.offerIcon}
                          colors={{
                            fill: '#000',
                          }}
                          height={16}
                          width={16}
                        />

                        <Text
                          style={[
                            {
                              fontSize: 16,
                              color: theme.text.primary,
                              ...theme.fontConfig.regular,
                              ...globalStyles.mL15,
                            },
                          ]}
                        >
                          Create Scheme
                        </Text>
                      </TouchableOpacity>
                    )}
                  </Hoverable>
                </div>

                <Hoverable>
                  {({ hovered }) => (
                    <TouchableOpacity
                      style={[
                        {
                          backgroundColor: hovered ? '#EBF6FD' : 'white',
                          flexDirection: 'row',
                          alignItems: 'center',
                        },
                        styles.paddingRow,
                      ]}
                      // onPress={() =>
                      //   onClickDisableEnable &&
                      //   onClickDisableEnable(product?.id)
                      // }
                      onPress={() => {
                        onClickDisableEnable &&
                          onClickDisableEnable(product?.id, product?.productId);

                        // setIsPopupOpen(false); // Close popup after clicking
                      }}
                    >
                      <Image
                        resizeMode="contain"
                        source={{
                          uri: product?.enabled
                            ? SHARED_SVGS.DisableIcon // Show Disable icon when enabled
                            : SHARED_SVGS.EnableIcon, // Show Enable icon when disabled
                        }}
                        style={{
                          height: 20,
                          width: 20,
                          marginRight: 12,
                        }}
                      />
                      <Text
                        style={[
                          {
                            fontSize: 16,
                            color: theme.text.primary,
                            ...theme.fontConfig.regular,
                          },
                        ]}
                        // nativeID="generic-table-cell-text"
                      >
                        {`${product?.enabled ? 'Disable' : 'Enable'}`}
                      </Text>
                    </TouchableOpacity>
                  )}
                </Hoverable>
              </View>
            </Popup>
          </View>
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
      } else if (enableProducts || disableProducts) {
        let ids: number[] = [];
        if (enableProducts) {
          ids = data
            ?.filter((x: ProductVariants) => !x?.enabled && x?.id)
            ?.map((x: any) => x?.id);
        }
        if (disableProducts) {
          ids = data
            ?.filter((x: ProductVariants) => x?.enabled && x?.id)
            ?.map((x: any) => x?.id);
        }
        if (selectedIds?.length !== 0) {
          setSelectedIds([]);
        } else {
          setSelectedIds(ids);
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
      wrapperClassName="fixActionColumn product-data-table"
      showFixedColumnShadow={onSelect && true}
      headerPaddingLeft={onSelect && 32}
      rowPaddingLeft={onSelect && 32}
    />
  );
};

const styles = StyleSheet.create({
  ptsWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
    padding: 0,
  },
  strikedText: {
    fontSize: 12,
    textDecorationLine: 'line-through',
    opacity: 0.7,
    textAlign: 'right',
  },
  notStrikedText: {
    fontSize: 12,
    // textDecorationLine: 'line-through',
    marginLeft: 3,
    opacity: 0.7,
    textAlign: 'right',
  },
  marginWrapper: {
    color: '#24118A',
  },
  paddingRow: {
    paddingLeft: 16,
    paddingVertical: 8,
    paddingRight: 16,
  },
  popupContainer: {
    shadowColor: colors.black.color,
    shadowOpacity: 0.29,
    shadowRadius: 12,
    shadowOffset: { height: 4, width: 0 },
    backgroundColor: colors.white.color,
    borderWidth: 1,
    borderColor: '#C9CCD680',
    borderRadius: 4,
    paddingVertical: 8,
    marginTop: -4,
  },
});
export default ProductsList;
