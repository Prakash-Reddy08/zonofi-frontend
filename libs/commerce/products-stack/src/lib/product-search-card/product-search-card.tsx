import { SVGS } from '@zonofi/commerce-design-system';
import { getConfigValue, getFormattedAmount } from '@zonofi/common';
import {
  AddToCart,
  AddToOrder,
  SearchCard,
} from '@zonofi/seller-design-system';
import {
  EditLineData,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import {
  CustomPopUp,
  Environment,
  KeyboardItemMetaData,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import Parser from 'html-react-parser';
import _, { isUndefined } from 'lodash';
import React, { useContext, useMemo, useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { useLocation } from 'react-router-dom';

/* eslint-disable-next-line */
export interface ProductSearchCardProps {
  name?: string;
  sku?: string;
  pts?: any;
  item?: any;
  currentStock?: number;
  moq?: number;
  enableDivider?: boolean;
  collections?: any[];
  setSelectedId?: (id: number) => void;
  selectedId?: number;
  setIsOpen?: (state: boolean) => void;
  data?: any;
  keyboardItemMetaData?: KeyboardItemMetaData;
  searchAndAdd?: boolean;
  // add to order related props
  isShowAddToOrder?: boolean;
  orderData?: EditLineData[];
  setOrderData?: (
    actionType: string,
    productVariantId: number,
    updatedLineData: EditLineData
  ) => void;
  isActiveForOrder?: boolean;
  productId?: number;
  setSelectedProductId?: React.Dispatch<React.SetStateAction<number>>;
}

export const ProductSearchCard: React.FC<ProductSearchCardProps> = ({
  name,
  sku,
  pts,
  currentStock,
  moq,
  enableDivider,
  collections,
  setSelectedId,
  selectedId,
  setIsOpen,
  item,
  data,
  keyboardItemMetaData,
  searchAndAdd = false,
  // add to order related props
  isShowAddToOrder = false,
  orderData,
  setOrderData,
  isActiveForOrder,
  productId,
  setSelectedProductId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const sellerWorkspaceId = selectedPrincipal?.sellerId;
  const [fetchScheme, schemeResponse] = useLazyGetSchemeQuery();
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const location = useLocation();
  const enableAddToCart =
    location?.pathname?.includes('thread') || selectedPrincipal.isCfa
      ? searchAndAdd
      : selectedPrincipal?.type === 'P';
  let additionalOffers: any = [];
  additionalOffers = collections?.slice(2);

  const [hover, setHover] = useState<number | null>(null);

  const productInOrder = orderData?.find(
    (line) => line?.productVariantId === item?.id
  );

  const isKeyboardActiveRow = useMemo(() => {
    if (isUndefined(keyboardItemMetaData)) {
      return false;
    }
    return (
      keyboardItemMetaData?.keyboardActiveIndex ===
      keyboardItemMetaData?.itemIndex
    );
  }, [keyboardItemMetaData]);

  const handlePopupClick = (id: number) => {
    fetchScheme({
      principalWorkspaceId: sellerWorkspaceId,
      id: id,
    });
  };

  const getTag = (text: string, icon?: string, type?: boolean) => {
    if (text.toLowerCase().includes('drug')) {
      return null;
    }
    return (
      <View
        style={{
          borderColor: type ? 'transparent' : '#DFE0E0',
          borderWidth: 1,
          paddingHorizontal: 4,
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 4,
          marginRight: 6,
          backgroundColor: type ? 'rgba(100, 230, 186, 0.1)' : 'transparent',
          flexDirection: 'row',
        }}
      >
        {icon && <img src={icon} style={{ padding: 3 }} />}

        <Text
          style={{
            fontSize: 10,
            color: type ? '#00C17F' : theme.text.primary,
            padding: 4,
          }}
          numberOfLines={2}
          ellipsizeMode="tail"
        >
          {text}
        </Text>
      </View>
    );
  };

  const getData = (heading: string, value: any) => {
    return (
      <View
        style={{
          paddingHorizontal: 5,
          paddingVertical: 8,
        }}
      >
        <Text
          style={{
            color: theme.text.primary,
            fontSize: 12,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          {heading}
        </Text>
        <Text
          style={{
            color: theme.text.primary,
            fontSize: 14,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          {value}
        </Text>
      </View>
    );
  };

  const getContent = (
    type: string,
    heading: string,
    code: any,
    sku: any,
    pts: any,
    discount: any,
    minQty: any,
    maxQty: any
  ) => {
    return (
      <View>
        <Text
          style={{
            paddingVertical: 8,
            paddingHorizontal: 5,
            color: '#808285',
            fontSize: 12,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          {`SCHEME - ${type}`.toUpperCase()}
        </Text>
        <Text
          style={{
            paddingVertical: 15,
            paddingHorizontal: 5,
            color: theme.text.primary,
            fontSize: 14,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          {heading}
        </Text>
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{ flexDirection: 'row', width: '52%', paddingRight: 15 }}
          >
            {getData('Scheme Code', code)}
          </View>
          {getData('SKU Code', sku)}
        </View>
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{ flexDirection: 'row', width: '52%', paddingRight: 15 }}
          >
            {getData(isPharmConnect ? 'PTS' : 'Buying Price', pts)}
          </View>
          {type === 'buy_x_get_y_free'
            ? getData('FreeQty', discount)
            : getData('Discount', discount)}
        </View>
        <View style={{ flexDirection: 'row' }}>
          <View
            style={{ flexDirection: 'row', width: '52%', paddingRight: 15 }}
          >
            {getData('min Qty', minQty)}
          </View>
          {getData('max Qty', maxQty)}
        </View>
      </View>
    );
  };

  return (
    <SearchCard
      isKeyboardActive={isKeyboardActiveRow}
      left={
        <View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <div
              className="primary-font-semibold"
              style={{
                fontSize: 16,
                // paddingBottom: 8,
                color: theme.text.primary,
                marginRight: 4,
              }}
            >
              {Parser(name ?? '')}
            </div>
            {isActiveForOrder === false && (
              <Icon
                name="locked"
                type="fontisto"
                size={16}
                color="#D8534E"
                style={{ marginBottom: 3 }}
              />
            )}
          </View>
          <View style={{ flexDirection: 'row', marginVertical: 5 }}>
            {item?.isSpecial && getTag('Special Product', SVGS.Special)}
            {collections &&
              collections?.map((collection: any, index: any) => {
                return (
                  <div style={{ flexDirection: 'row', display: 'flex' }}>
                    {index <= 1 ? (
                      collection?.promotionType === 'buy_x_get_y_free' ||
                      collection?.promotionType === 'product_discount' ? (
                        <CustomPopUp
                          icon={
                            <>
                              {getTag(
                                collection?.name,
                                // collection?.promotionType === 'buy_x_get_y_free'
                                //   ? `Buy ${collection.minQtyASC} Qty, get ${collection.freeQtyASC} free`
                                //   : `Buy ${collection.minQtyASC} Qty, get ${collection.discount} % off`,
                                collection?.promotionType === 'buy_x_get_y_free'
                                  ? SVGS.Free
                                  : SVGS.offer
                              )}
                            </>
                          }
                          arrow={true}
                          event={'click'}
                          onOpen={() => {
                            handlePopupClick(collection?.id);
                          }}
                          color={theme.tag}
                          border={{
                            borderRadius: 4,
                          }}
                          padding={'15px'}
                          content={
                            <>
                              {getContent(
                                schemeResponse?.data?.promotionType ?? '-',
                                schemeResponse?.data?.name ?? '-',
                                schemeResponse?.data?.promotionCode ?? '-',
                                schemeResponse?.data?.skusX ?? '-',
                                schemeResponse?.data?.pts ?? '-',
                                schemeResponse?.data?.promotionType ===
                                  'buy_x_get_y_free'
                                  ? (schemeResponse?.data?.qtyY ?? '-')
                                  : (schemeResponse?.data?.discountPercentage ??
                                      '-'),
                                schemeResponse?.data?.minimumQty ?? '-',
                                '-'
                              )}
                            </>
                          }
                        />
                      ) : (
                        <>
                          {_.isString(collection) &&
                            (collection === 'New'
                              ? getTag(collection, SVGS.New)
                              : getTag(collection, SVGS.Folder))}
                        </>
                      )
                    ) : (
                      <></>
                    )}
                  </div>
                );
              })}

            <CustomPopUp
              icon={
                <span
                  style={{
                    color: theme.text.primary,
                    fontSize: 16,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    textAlign: 'center',
                  }}
                >
                  {collections && collections?.length - 2 > 0
                    ? `+${collections.length - 2}`
                    : ''}
                </span>
              }
              border={{
                borderRadius: 4,
                borderColor: '#C9CCD6',
                borderWidth: 1,
                borderStyle: 'solid',
              }}
              event={'click'}
              arrow={false}
              color={theme.tag}
              padding={'15px'}
              content={
                <View style={{ flexDirection: 'row' }}>
                  {collections &&
                    collections?.slice(2)?.map((collection: any, index) => {
                      return (
                        <div
                          style={{
                            flexDirection: 'row',
                            display: 'flex',
                            margin: 5,
                          }}
                          key={index}
                        >
                          {collection?.promotionType === 'buy_x_get_y_free' ||
                          collection?.promotionType === 'product_discount'
                            ? getTag(
                                collection?.promotionType === 'buy_x_get_y_free'
                                  ? 'Free Product'
                                  : 'Offer',
                                collection?.promotionType === 'buy_x_get_y_free'
                                  ? SVGS.Free
                                  : SVGS.offer
                              )
                            : _.isString(collection) &&
                              (collection === 'New'
                                ? getTag(collection, SVGS.New)
                                : getTag(collection, SVGS.Folder))}
                        </div>
                      );
                    })}
                </View>
              }
            />
          </View>
          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
            }}
          >
            {Parser(
              `SKU Code: ${sku} | PTS: ${getFormattedAmount(
                pts
              )} | Current Stock: ${currentStock} | MOQ: ${moq}`
            )}
          </Text>
        </View>
      }
      right={
        enableAddToCart ? (
          <View style={{ marginRight: 50 }}>
            <AddToCart
              selectedOrder={data}
              keyboardItemMetaData={keyboardItemMetaData}
              defaultMOQ={data?.minOrderQty ?? data?.promotions?.[0]?.minQtyASC}
            />
          </View>
        ) : isShowAddToOrder ? (
          <View style={{ marginRight: 50 }}>
            <AddToOrder
              product={item}
              //@ts-ignore
              productInOrder={productInOrder}
              setOrderData={setOrderData}
            />
          </View>
        ) : (
          <TouchableOpacity
            style={{ flexDirection: 'row', height: 20, alignItems: 'center' }}
            onPress={() => {
              selectedId && setSelectedId && setSelectedId(selectedId);
              setIsOpen && setIsOpen(true);
              setSelectedProductId?.(productId ?? 0);
            }}
          >
            <div
              onMouseEnter={() => {
                setHover(item?.id);
              }}
              onMouseLeave={() => {
                setHover(null);
              }}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                display: 'flex',
                justifyContent: 'center',
                padding: '5px 10px',
                borderRadius: '4px',
                color: '#32A7E8',
                cursor: 'pointer',
                fontSize: 14,
                background:
                  hover === item?.id
                    ? 'var(--primary-cyan-prim-c2)'
                    : '#EBF6FD',
              }}
            >
              <span className="primary-font-semibold">View Details</span>
              <Icon
                type={'font-awesome'}
                name={'arrow-circle-right'}
                color={colors.steelBlue.color}
                size={12}
                style={{ marginLeft: 8, marginTop: 3 }}
              />
            </div>
          </TouchableOpacity>
        )
      }
      enableDivider={enableDivider}
    />
  );
};

export default ProductSearchCard;
