import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { View, TouchableOpacity, Image, Text, StyleSheet } from 'react-native';
import {
  colors,
  ThemeContext,
  CustomPopUp,
  Tag,
  KeyboardItemMetaData,
  scrollToItem,
  KeyboardAction,
  getTagItem,
  fontConfig,
  SHARED_SVGS,
  CFA_COMMERCE_ROUTES_VARIABLES,
  CustomBeacon,
  Tooltip,
  SegmentTag,
  globalStyles,
  SegmentTagsPopup,
} from '@zonofi/shared';
import {
  useAppSelector,
  ProductVariants,
  getActivePOOrderLines,
  POLineData,
  SchemeTypes,
  getSearchActive,
  useGetLoggedInUserType,
  CategoryFilterItem,
  dispatch,
  updateActiveTourTooltipIndex,
  getActiveTourTooltipIndex,
  getUserData,
  getWorkspaceId,
  getIsTourActive,
  Product,
  useGetIsUserPermitted,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  OfferTooltip,
  ProtectedTouchableOpacity,
} from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { Hoverable } from 'react-native-web-hover';
import Icon from 'react-native-easy-icon';
import { getFormattedAmount, titleTruncate } from '@zonofi/common';
import { ProductTitleWithImage } from '../product-title-with-image/product-title-with-image';
import './product-list.scss';
import { KebabMenu } from '@zonofi/zo-components';
import { useLocation, useNavigate } from 'react-router-dom';
import { finService } from '@zonofi/seller-rtk-store';
import CategoriesModal from './components/categories-modal';

interface UseProductsListProps {
  data: any;
  onOpenDrawer: any;
  selectedIds: any;
  setSelectedIds: any;
  setSortBy: any;
  sortDirection: any;
  setSortDirection: any;
  selectedRows: any;
  setSelectedRows: any;
  columnConfig: any;
  orderData: any;
  setOrderData: any;
  editOrder: any;
  onClickEdit: any;
  onClickDisableEnable: any;
  addingProductToOrder: any;
  categoryEdit: any;
  categoryActionType: any;
  onSelect: any;
  enableProducts: any;
  disableProducts: any;
  setIsOpenDetailsDrawer: any;
  productsResponse: any;
  selectedVariantsIds?: number[];
  setSelectedVariantIds?: React.Dispatch<React.SetStateAction<number[]>>;
  shareCatalogueOpen?: boolean;
}

export const useProductsList = ({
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
  setIsOpenDetailsDrawer,
  productsResponse,
  selectedVariantsIds,
  setSelectedVariantIds,
  shareCatalogueOpen,
}: UseProductsListProps) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [openLock, setOpenLock] = useState({
    open: false,
    id: 0,
  });
  const location = useLocation();
  const locationStates = location?.state;
  const navigate = useNavigate();

  const activeTourTooltipIndex = useAppSelector(getActiveTourTooltipIndex);
  const isTourActive = useAppSelector(getIsTourActive);
  const [visibleTagsCount, setVisibleTagsCount] = useState(2);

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
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [productHover, setProductHover] = useState({
    isHovered: false,
    isPopupOpen: false,
    id: 0,
  });

  const updateVisibleTags = () => {
    if (window.innerWidth < 1279) {
      setVisibleTagsCount(1);
    } else if (window.innerWidth >= 1280 && window.innerWidth <= 1479) {
      setVisibleTagsCount(2);
    } else {
      setVisibleTagsCount(3);
    }
  };

  useEffect(() => {
    updateVisibleTags();
    window.addEventListener('resize', updateVisibleTags);
    return () => window.removeEventListener('resize', updateVisibleTags);
  }, []);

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
    maxLimit: number,
    productId?: number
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
                            _.startCase(_.toLower(item[key])),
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
            <CategoriesModal
              categoryActionType={'assign'}
              productId={productId || 0}
            />
          </Text>
        )}
      </View>
    );
  };

  console.log(
    'camel Case conversion : ',
    _.startCase('1212314 new test case lodash').replace(/ /g, '')
  );

  const getProductTitle = (
    name: string,
    isActiveForOrder: boolean,
    id: number,
    segments: any[] = []
  ) => (
    <div
      style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}
    >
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
        {name}
      </p>
      {!isActiveForOrder && loggedInUserType === 'cfa' && renderLock(id)}
    </div>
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

  const getProductListActions = (product: ProductVariants) => {
    return [
      {
        icon: SHARED_SVGS.EditIcon,
        size: 24,
        text: 'Edit Details',
        onClick: () => {
          onClickEdit && onClickEdit(product?.id, product?.productId);
          finService.trackEvent('product-view-edit', {
            user_id: userData?.id,
            email: userData?.email,
            name: userData?.firstName + ' ' + userData?.lastName,
            sellerWorkspaceId: workspaceId,
          });
        },
        fontColor: 'black',
      },
      {
        icon: SHARED_SVGS.DiscountIcon,
        text: 'Create Scheme',
        size: 24,
        onClick: () => {
          onClickEdit && onClickEdit(product?.id, product?.productId);

          navigate(
            `${CFA_COMMERCE_ROUTES_VARIABLES.CREATE_SCHEME_VIEW(product?.id)}`
          );
        },
        fontColor: 'black',
      },
      {
        text: '',
        isDivider: true,
        onClick: () => {},
      },
      {
        icon: product?.enabled ? SHARED_SVGS.ToggleOff : SHARED_SVGS.EnableIcon,
        text: product?.enabled ? 'Disable' : 'Enable',
        size: 24,
        onClick: () => {
          onClickDisableEnable &&
            onClickDisableEnable(product?.productVariantId, product?.productId);
        },
        fontColor: product?.enabled ? '#DD360C' : 'black',
      },
    ];
  };

  console.log('enableDisable', enableProducts, disableProducts, categoryEdit);
  const getGroupedProductTableMap = (productsResponse: Product[]) => {
    const rows: { type: string; parentSku?: string; productId?: number }[] = [];

    productsResponse?.forEach((product, productIndex) => {
      const parentSku = product.parentSku;

      rows.push({
        type: 'parent',
        parentSku: parentSku,
        productId: product?.id,
      });

      // Add variant rows
      if (product?.productVariants && product?.productVariants?.length > 0) {
        product?.productVariants?.forEach((variant, index) => {
          const promotion = variant.promotions?.[0];

          // Calculate discount
          const disc = Number(variant?.promotions?.[0]?.discount);
          const discType = variant?.promotions?.[0]?.promotionType;
          const cfaId = variant?.cfas ? variant?.cfas[0]?.cfaId : '';

          let discountedPrice;
          if (disc) {
            const orgPrice = variant?.price / 100;
            const discAmt = (orgPrice / 100) * disc;
            discountedPrice = orgPrice - discAmt;
          }

          const productInACart =
            orderLines.find(
              (x: POLineData) => Number(x?.productVariantId) === product?.id
            )?.quantity || 0;

          const productInOrder = orderData?.find(
            (line) => line?.productVariantId === variant?.id
          );

          const isActiveForOrder = variant?.isActiveForOrderCfaIds
            ? variant?.isActiveForOrderCfaIds?.includes(cfaId)
            : true;

          const allOffers = [
            ...(variant?.promotions ?? []),
            ...(variant?.collections ?? []),
          ];

          const additionalOffers = allOffers.slice(2);
          let checkbox =
            enableProducts && variant.enabled
              ? SVGS.CheckboxDisabledNew
              : disableProducts && !variant.enabled
                ? SVGS.CheckboxDisabledNew
                : selectedIds?.includes(variant?.productVariantId)
                  ? SVGS.Checked
                  : SVGS.DefaultCheck;
          if (categoryEdit) {
            checkbox =
              categoryActionType === 'remove' &&
              variant?.categories?.length === 0
                ? SVGS.CheckBoxGrey
                : selectedIds?.includes(product.id!)
                  ? index === 0
                    ? SVGS.Checked
                    : SVGS.CheckBoxGrey
                  : index === 0
                    ? SVGS.DefaultCheck
                    : SVGS.CheckboxDisabledNew;
          }
          rows.push({
            type: 'variant',
            ...{
              id: variant.id,
              productWithImage:
                categoryEdit ||
                enableProducts ||
                disableProducts ||
                shareCatalogueOpen ? (
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity
                      onPress={() => {
                        if (
                          categoryActionType === 'remove' &&
                          variant?.categories?.length === 0
                        ) {
                          return;
                        }
                        if (categoryEdit && selectedIds.includes(product.id)) {
                          if (index !== 0) return;
                          setSelectedIds(
                            selectedIds.filter((x) => x !== product.id)
                          );
                          setSelectedVariantIds?.((prev) =>
                            prev.filter((x) => x !== variant?.productId)
                          );
                          setSelectedRows(
                            selectedRows.filter(
                              (x) =>
                                x?.id !== product.id ||
                                x?.id !== variant.productVariantId
                            )
                          );
                        } else if (
                          selectedIds?.includes(variant?.productVariantId)
                        ) {
                          setSelectedIds(
                            selectedIds.filter(
                              (x) => x !== variant?.productVariantId
                            )
                          );
                          setSelectedRows(
                            selectedRows.filter(
                              (x) => x?.id !== variant?.productVariantId
                            )
                          );
                        } else {
                          if (enableProducts && variant.enabled) return;
                          if (disableProducts && !variant.enabled) return;
                          if (categoryEdit) {
                            if (index !== 0) return;
                            setSelectedIds([...selectedIds, product.id]);
                            if (variant.productVariantId) {
                              setSelectedVariantIds?.((prev) => [
                                ...prev,
                                variant?.productId!,
                              ]);
                            }
                          } else {
                            setSelectedIds([
                              ...selectedIds,
                              variant?.productVariantId,
                            ]);
                          }
                          setSelectedRows([...selectedRows, variant]);
                        }
                      }}
                      disabled={
                        categoryActionType === 'remove' &&
                        variant?.categories?.length === 0
                      }
                      style={{
                        paddingRight: 20,
                        paddingLeft: 5,
                      }}
                    >
                      <Image
                        source={{
                          uri: checkbox,

                          /**
                         *   ? SVGS.CheckBoxGrey
                          : categoryActionType === 'remove' &&
                            variant?.categories?.length === 0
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
                      product={variant}
                      onClick={() => {
                        finService.trackEvent('product-view-edit', {
                          user_id: userData?.id,
                          email: userData?.email,
                          name: userData?.firstName + ' ' + userData?.lastName,
                          sellerWorkspaceId: workspaceId,
                        });
                        onOpenDrawer(
                          Number(variant?.id),
                          Number(variant?.productId)
                        );
                        console.log('product678', product);
                      }}
                      productIndex={productIndex}
                      variantIndex={index}
                    />
                  </View>
                ) : (
                  <ProductTitleWithImage
                    product={variant}
                    onClick={() => {
                      finService.trackEvent('product-view-edit', {
                        user_id: userData?.id,
                        email: userData?.email,
                        name: userData?.firstName + ' ' + userData?.lastName,
                        sellerWorkspaceId: workspaceId,
                      });
                      console.log('product678', product);

                      onOpenDrawer(
                        Number(variant?.id),
                        Number(variant?.productId)
                      );
                      dispatch(
                        updateActiveTourTooltipIndex(activeTourTooltipIndex + 1)
                      );
                    }}
                    productIndex={productIndex}
                    variantIndex={index}
                  />
                ),
              skuCode: categoryEdit ? (
                {
                  title: variant.sku,
                  image: (
                    <TouchableOpacity
                      onPress={() => {
                        if (selectedIds?.includes(variant?.productVariantId)) {
                          setSelectedIds(
                            selectedIds.filter(
                              (x) => x !== variant?.productVariantId
                            )
                          );
                        } else {
                          setSelectedIds([
                            ...selectedIds,
                            variant?.productVariantId,
                          ]);
                        }
                      }}
                      disabled={
                        categoryActionType &&
                        categoryActionType === 'remove' &&
                        variant?.categories?.length === 0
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
                            variant?.categories?.length === 0
                              ? SVGS.CheckBoxGrey
                              : selectedIds?.includes(variant?.productVariantId)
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
                    console.log('product678', variant);
                    finService.trackEvent('product-view-edit', {
                      user_id: userData?.id,
                      email: userData?.email,
                      name: userData?.firstName + ' ' + userData?.lastName,
                      sellerWorkspaceId: workspaceId,
                    });
                    onOpenDrawer(
                      Number(variant?.id),
                      Number(variant?.productId)
                    );
                  },
                  textOverflowLimit: 50,
                }
              ) : (
                <div
                  style={{ position: 'relative' }}
                  onClick={() => {
                    console.log('product678 this case is clicked', product);
                    isTourActive &&
                      activeTourTooltipIndex === 1 &&
                      dispatch(
                        updateActiveTourTooltipIndex(activeTourTooltipIndex + 1)
                      );
                  }}
                >
                  {variant?.sku}
                  {activeTourTooltipIndex === 1 &&
                    isTourActive &&
                    productIndex === 0 &&
                    index === 0 && (
                      <CustomBeacon style={{ top: '15%', left: '120%' }} />
                    )}
                </div>
              ),
              skuCodeSelection: {
                title: variant?.sku,
                image: (
                  <ProtectedTouchableOpacity
                    permissions={['order_write']}
                    onPress={() => {
                      if (editOrder) {
                        if (!productInOrder) {
                          if (selectedIds?.includes(variant?.id)) {
                            setSelectedIds(
                              selectedIds.filter((x) => x !== variant?.id)
                            );
                            setSelectedRows(
                              selectedRows.filter((x) => x?.id !== variant?.id)
                            );
                          } else {
                            setSelectedIds([...selectedIds, variant?.id]);
                            setSelectedRows([...selectedRows, variant]);
                          }
                        }
                      } else if (productInACart === 0) {
                        if (selectedIds?.includes(variant?.id)) {
                          setSelectedIds(
                            selectedIds.filter((x) => x !== variant?.id)
                          );
                          setSelectedRows(
                            selectedRows.filter((x) => x?.id !== variant?.id)
                          );
                        } else {
                          setSelectedIds([...selectedIds, variant?.id]);
                          setSelectedRows([...selectedRows, variant]);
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
                            ? selectedIds?.includes(variant?.id)
                              ? SVGS.Checked
                              : SVGS.DefaultCheck
                            : SVGS.DefaultCheck
                          : productInACart === 0
                            ? selectedIds?.includes(variant?.id)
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
                  onOpenDrawer(Number(variant?.id), Number(variant?.productId));
                  finService.trackEvent('product-view-edit', {
                    user_id: userData?.id,
                    email: userData?.email,
                    name: userData?.firstName + ' ' + userData?.lastName,
                    sellerWorkspaceId: workspaceId,
                  });
                },
                textOverflowLimit: 50,
              },
              productTitle: [
                variant?.name && !_.isEmpty(variant?.name) ? (
                  variant?.name?.length < 30 ? (
                    getProductTitle(
                      _.startCase(variant?.name.toLowerCase()),
                      isActiveForOrder,
                      variant?.id,
                      variant?.segments ?? []
                    )
                  ) : (
                    <View
                      style={{ flexDirection: 'row', alignItems: 'center' }}
                    >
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
                            {titleTruncate(
                              _.startCase(variant.name.toLowerCase()) ?? '-',
                              20
                            )}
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
                            {_.startCase(variant?.name.toLowerCase())}
                          </Text>
                        }
                        padding={'10px'}
                        border={{
                          borderRadius: 3,
                        }}
                      />
                      {!isActiveForOrder &&
                        loggedInUserType === 'cfa' &&
                        renderLock(variant?.id)}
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
                                item?.toLowerCase() === 'new'
                                  ? SVGS.New
                                  : SVGS.Folder,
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
                                      item?.promotionType ===
                                      SchemeTypes.BUYXGETY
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
                variant?.segments && variant?.segments?.length > 0
                  ? (() => {
                      const segments = variant?.segments || [];
                      const visibleSegments = segments.slice(
                        0,
                        visibleTagsCount
                      );
                      const moreSegments = segments.slice(visibleTagsCount);

                      return (
                        <div
                          style={{
                            ...globalStyles.displayFlex,
                            ...globalStyles.alignItemsCenter,
                            gap: '6px',
                            marginTop: '8px',
                          }}
                        >
                          {visibleSegments.map((item, index) => (
                            <SegmentTag
                              key={index}
                              mainText={item.segmentName}
                            />
                          ))}
                          {moreSegments.length > 0 && (
                            <SegmentTagsPopup tags={moreSegments} />
                          )}
                        </div>
                      );
                    })()
                  : null,
              ],
              scheme: promotion?.promotion ?? 'N.A',
              pts: (
                <View style={styles.ptsWrapper}>
                  <Text>{getFormattedAmount((variant.price ?? 0) / 100)}</Text>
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
                    variant?.categories ?? [],
                    variant,
                    'categoryName',
                    20,
                    2,
                    product?.id
                  )}
                </View>
              ),
              ptr: (
                // getFormattedAmount((product.PTR ?? 0) / 100),
                <View style={styles.ptsWrapper}>
                  {!_.isNaN(disc) && discType !== 'buy_x_get_y_free' ? (
                    <Text>
                      {getFormattedAmount(
                        Number(discountedPrice?.toFixed(2)) ?? 0
                      )}
                    </Text>
                  ) : (
                    <Text>
                      {getFormattedAmount((variant.price ?? 0) / 100)}
                    </Text>
                  )}
                </View>
              ),
              currentStock: variant.stock ?? '-',
              cfaInventory: '-',
              marginPrice: variant?.PTR ? (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    height: '100%',
                  }}
                >
                  <span style={styles.marginWrapper}>
                    {getFormattedAmount(variant?.PTR / 100)}
                  </span>
                  {/* {!_.isNaN(disc) && (
              <span
                style={{
                  ...styles.notStrikedText,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%',
                  height: '100%',
                  // color: 'rgba(128,128,128,0.7)'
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
            )} */}
                </div>
              ) : (
                <View
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  -
                </View>
              ),
              // product?.margin ?
              //   Math.ceil(
              //     parseFloat(product?.margin?.slice(0, product?.margin?.length - 1)) *
              //     100
              //   ) / 100 + '%' : '-',
              packSize: variant.packSize ?? '1',
              status: (
                <Tag
                  style={{
                    // backgroundColor: product.enabled
                    //   ? theme.status.background.success
                    //   : theme.status.background.danger,
                    // text: product.enabled
                    //   ? theme.status.success
                    //   : theme.status.danger,
                    backgroundColor: variant.enabled ? '#CCEFE0' : '#F7CFC5',
                    text: variant.enabled ? '#135439' : '#631805',
                    borderColor: colors.transparent.color,
                    borderRadius: 4,
                    // paddingVertical:4,
                    // paddingHorizontal:8,
                  }}
                  isBold={false}
                  label={variant.enabled ? 'Enabled' : 'Disabled'}
                  borderless={true}
                  letterSpacing={false}
                  variant="small"
                />
              ),
              taxCategory: variant?.taxCategory?.name ?? '-',
              addToCart: {
                ...variant,
                keyboardItemMetaData: {
                  ...keyboardItemMetaData,
                  itemIndex: index,
                },
                defaultMOQ:
                  variant?.minOrderQty ?? variant?.promotions?.[0]?.minQtyASC,
              },
              addToOrder: {
                product: variant,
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
                  onClick={() => onSelect && onSelect(variant)}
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
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                  }}
                >
                  <Hoverable>
                    {({ hovered }) => (
                      <KebabMenu
                        options={getProductListActions(variant)}
                        CamId={variant?.id.toString()}
                        hovered={hovered}
                        kebabMenuCustomStyles={{
                          justifyContent: 'center !important',
                          alignItems: 'center !important',
                        }}
                        anchorOrigin={{
                          vertical: 'bottom',
                          horizontal: 'right',
                        }}
                        transformOrigin={{
                          vertical: 'top',
                          horizontal: 'right',
                        }}
                      />
                    )}
                  </Hoverable>
                </div>
              ),
            },
          });
        });
      }
    });

    return rows;
  };

  const getRowCellDataMap = (data: ProductVariants[]) => {
    return data.map((product, index) => {
      const segments = product?.segments || [];

      const visibleSegments = segments.slice(0, visibleTagsCount);

      const moreSegments = segments.slice(visibleTagsCount);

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
          categoryEdit ||
          enableProducts ||
          disableProducts ||
          shareCatalogueOpen ? (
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

                    // /**
                    //      *   ? SVGS.CheckBoxGrey
                    //       : categoryActionType === 'remove' &&
                    //         product?.categories?.length === 0
                    //         ? SVGS.CheckBoxGrey
                    //         : selectedIds?.includes(product?.productVariantId)
                    //           ? SVGS.Checked
                    //           : SVGS.DefaultCheck,
                    //      */
                  }}
                  style={{
                    height: 16,
                    width: 16,
                  }}
                />
              </TouchableOpacity>
              <ProductTitleWithImage
                product={product}
                onClick={() => {
                  finService.trackEvent('product-view-edit', {
                    user_id: userData?.id,
                    email: userData?.email,
                    name: userData?.firstName + ' ' + userData?.lastName,
                    sellerWorkspaceId: workspaceId,
                  });
                  onOpenDrawer(Number(product?.id), Number(product?.productId));
                  console.log('product678', product);
                }}
              />
            </View>
          ) : (
            <ProductTitleWithImage
              product={product}
              onClick={() => {
                finService.trackEvent('product-view-edit', {
                  user_id: userData?.id,
                  email: userData?.email,
                  name: userData?.firstName + ' ' + userData?.lastName,
                  sellerWorkspaceId: workspaceId,
                });
                console.log('product678', product);

                onOpenDrawer(Number(product?.id), Number(product?.productId));
                dispatch(
                  updateActiveTourTooltipIndex(activeTourTooltipIndex + 1)
                );
              }}
            />
          ),
        skuCode: categoryEdit ? (
          {
            title: product.sku,
            image: (
              <TouchableOpacity
                onPress={() => {
                  if (selectedIds?.includes(product?.productVariantId)) {
                    setSelectedIds(
                      selectedIds.filter((x) => x !== product?.productVariantId)
                    );
                  } else {
                    setSelectedIds([...selectedIds, product?.productVariantId]);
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
              console.log('product678', product);
              finService.trackEvent('product-view-edit', {
                user_id: userData?.id,
                email: userData?.email,
                name: userData?.firstName + ' ' + userData?.lastName,
                sellerWorkspaceId: workspaceId,
              });
              onOpenDrawer(Number(product?.id), Number(product?.productId));
            },
            textOverflowLimit: 50,
          }
        ) : (
          <div
            style={{ position: 'relative' }}
            onClick={() => {
              console.log('product678 this case is clicked', product);
              isTourActive &&
                activeTourTooltipIndex === 1 &&
                dispatch(
                  updateActiveTourTooltipIndex(activeTourTooltipIndex + 1)
                );
            }}
          >
            {product?.sku}
            {activeTourTooltipIndex === 1 && isTourActive && index === 0 && (
              <CustomBeacon style={{ top: '15%', left: '120%' }} />
            )}
          </div>
        ),
        skuCodeSelection: {
          title: product?.sku,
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
            finService.trackEvent('product-view-edit', {
              user_id: userData?.id,
              email: userData?.email,
              name: userData?.firstName + ' ' + userData?.lastName,
              sellerWorkspaceId: workspaceId,
            });
          },
          textOverflowLimit: 50,
        },
        productTitle: [
          product?.name && !_.isEmpty(product?.name) ? (
            product?.name?.length < 30 ? (
              getProductTitle(
                _.startCase(product?.name.toLowerCase()),
                isActiveForOrder,
                product?.id,
                product?.segments ?? []
              )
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
                      {titleTruncate(
                        _.startCase(product.name.toLowerCase()) ?? '-',
                        20
                      )}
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
                      {_.startCase(product?.name.toLowerCase())}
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
          // <Tooltip
          //   title={(product?.facets || [])
          //     ?.map((item) => `${item?.name}: ${item?.values?.[0]?.facetValue}`)
          //     .join(' • ')}
          // >
          //   <span className="primary-font-regular product-title-with-image-facets">
          //     {(product?.facets || [])?.map((item, i, arr) => {
          //       return `${item?.name}: ${item?.values?.[0]?.facetValue}${i < arr.length - 1 ? ' • ' : ''
          //         }`;
          //     })}
          //   </span>
          // </Tooltip>,
          (product?.facets?.filter((item) => item?.values?.[0]?.facetValue)
            .length ?? 0) > 0 ? (
            <Tooltip
              title={(product?.facets || [])
                .filter((item) => item?.values?.[0]?.facetValue)
                .map(
                  (item) => `${item?.name}: ${item?.values?.[0]?.facetValue}`
                )
                .join(' • ')}
            >
              <span className="primary-font-regular product-title-with-image-facets">
                {(product?.facets || [])
                  .filter((item) => item?.values?.[0]?.facetValue)
                  .map((item, i, arr) => {
                    return `${item?.name}: ${item?.values?.[0]?.facetValue}${
                      i < arr.length - 1 ? ' • ' : ''
                    }`;
                  })}
              </span>
            </Tooltip>
          ) : null,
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
                          item?.toLowerCase() === 'new'
                            ? SVGS.New
                            : SVGS.Folder,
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
          product?.segments && product?.segments?.length > 0 ? (
            <>
              <div
                style={{
                  ...globalStyles.displayFlex,
                  ...globalStyles.alignItemsCenter,
                  gap: '6px',
                }}
              >
                {visibleSegments?.map((item, index) => (
                  <SegmentTag key={index} mainText={item.segmentName} />
                ))}
                {moreSegments.length > 0 && (
                  <SegmentTagsPopup tags={moreSegments} />
                )}
              </div>
            </>
          ) : null,
        ],
        scheme: promotion?.promotion ?? 'N.A',
        pts: (
          <View style={styles.ptsWrapper}>
            <Text>{getFormattedAmount((product.price ?? 0) / 100)}</Text>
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
              2,
              product.id
            )}
          </View>
        ),
        ptr: (
          // getFormattedAmount((product.PTR ?? 0) / 100),
          <View style={styles.ptsWrapper}>
            {!_.isNaN(disc) && discType !== 'buy_x_get_y_free' ? (
              <Text>
                {getFormattedAmount(Number(discountedPrice?.toFixed(2)) ?? 0)}
              </Text>
            ) : (
              <Text>{getFormattedAmount((product.price ?? 0) / 100)}</Text>
            )}
          </View>
        ),
        currentStock: product.stock ?? '-',
        cfaInventory: '-',
        marginPrice: product?.PTR ? (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%',
              height: '100%',
            }}
          >
            <span style={styles.marginWrapper}>
              {getFormattedAmount(product?.PTR / 100)}
            </span>
            {/* {!_.isNaN(disc) && (
              <span
                style={{
                  ...styles.notStrikedText,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '100%',
                  height: '100%',
                  // color: 'rgba(128,128,128,0.7)'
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
            )} */}
          </div>
        ) : (
          <View
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            -
          </View>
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
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
            }}
          >
            <Hoverable>
              {({ hovered }) => (
                <KebabMenu
                  options={getProductListActions(product)}
                  CamId={product?.id?.toString()}
                  hovered={hovered}
                  kebabMenuCustomStyles={{
                    justifyContent: 'center !important',
                    alignItems: 'center !important',
                  }}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'right',
                  }}
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                />
              )}
            </Hoverable>
          </div>
        ),
      };
    });
  };

  const getCheckBoxIcon = () => {
    if (selectedIds?.length > 0) {
      if (
        selectedIds?.length === data?.length ||
        selectedIds?.length === productsResponse?.length
      ) {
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
          setSelectedVariantIds?.([]);
        } else {
          setSelectedIds(temp);
          setSelectedVariantIds?.(temp);
          setSelectedRows(tempRow);
        }
      } else if (categoryEdit && categoryActionType) {
        const temp = productsResponse?.map((x: any) => x?.id) || [];
        if (selectedIds?.length !== 0) {
          setSelectedIds([]);
          setSelectedVariantIds?.([]);
        } else {
          setSelectedIds(temp);
          setSelectedVariantIds?.(data?.map((x: any) => x?.id));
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
          setSelectedVariantIds?.([]);
        } else {
          setSelectedIds(ids);
          setSelectedVariantIds?.(ids);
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
          setSelectedVariantIds?.([]);
        } else {
          setSelectedIds(temp);
          setSelectedRows(tempRow);
          setSelectedVariantIds?.(temp);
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

  return {
    columns,
    tableParams,
    getRowCellDataMap,
    getGroupedProductTableMap,
  };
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
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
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
    marginTop: 4,
    minWidth: 110,
  },
});
