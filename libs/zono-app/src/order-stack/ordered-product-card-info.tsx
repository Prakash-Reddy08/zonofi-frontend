import { StyleSheet, Text, View } from 'react-native';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyGetSchemeQuery,
  dispatch,
  ProductLine,
  updateReOrderProductList,
  getReOrderProductsList,
} from '@zonofi/seller-rtk-store';
import { CheckBox } from '../common';
import { PromotionTag } from '../cart-stack';
import { getFormattedAmount } from '../helpers';
import React, { useEffect, useState } from 'react';
import { AddToCartVariant } from '../types';
import _ from 'lodash';
import Divider from '../common/divider';
import { QuantityHandlerButton } from './reorder-quantity-button';

interface OrderedProductInfoCardViewProps {
  item: ProductLine;
  onPress: (id: number) => void;
  index?: number;
}
const OrderedProductInfoCardView: React.FC<OrderedProductInfoCardViewProps> = ({
  item,
  onPress,
  index,
}) => {
  const [fetchScheme, schemeResponse] = useLazyGetSchemeQuery();

  const productsList = useAppSelector(getReOrderProductsList);

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId = selectedPrincipal?.principalWorkspaceId;

  const [isItemSelected, setItemSelected] = useState(false);

  useEffect(() => {
    if (item?.promotionIds && !_.isEmpty(item?.promotionIds)) {
      fetchScheme({
        principalWorkspaceId: sellerWorkspaceId,
        id: Number(item?.promotionIds[0]),
      });
    }
  }, [item?.promotionIds, sellerWorkspaceId]);

  useEffect(() => {
    const isItemIncludes = productsList?.filter(
      (i) => i?.productVariant?.id === item?.productVariant?.id && i?.selected
    );
    setItemSelected(isItemIncludes?.length > 0);
  }, [productsList]);

  const handleCheck = (checked) => {
    if (!checked) {
      // const data = [...selectedData, { ...item }];
      // dispatch(updateReOrderProductsSelectedList(data));
      const newData = productsList?.map((i) => {
        if (item?.productVariant?.id === i?.productVariant?.id) {
          return { ...i, selected: true };
        } else {
          return i;
        }
      });
      dispatch(updateReOrderProductList(newData));
    } else {
      // const data = [...selectedData];
      // const filteredData = data?.filter(
      //   (i) => i?.productVariant?.id !== item?.productVariant?.id
      // );
      // dispatch(updateReOrderProductsSelectedList(filteredData));

      const newData = productsList?.map((i) => {
        if (item?.productVariant?.id === i?.productVariant?.id) {
          return { ...i, selected: false };
        } else {
          return i;
        }
      });
      dispatch(updateReOrderProductList(newData));
    }
  };

  const borderStyles = {
    borderWidth: 1,
    borderColor: 'black',
  };

  return (
    <View
      style={[
        globalStyles.flexRow,
        globalStyles.pH12,
        globalStyles.pV6,
        globalStyles.mV8,
        globalStyles.borderRd8,
        globalStyles.gap12,
        {
          backgroundColor: colors['lightTheme'].secondary,
        },
        item?.selected && Boolean(item?.selected) && borderStyles,
      ]}
    >
      <View style={[globalStyles.mT8]}>
        <CheckBox
          disabled={false}
          onPress={handleCheck}
          isSelected={item?.selected ? Boolean(item?.selected) : false}
        />
      </View>
      <ThreeVerticalSectionsCard
        border={true}
        onPress={() => onPress(item?.id)}
        isShowDefaultContainerStyle={false}
        containerStyles={[
          globalStyles.mV6,
          // index === 0 && globalStyles.mT14,
          {
            flex: 1,
          },
        ]}
        firstSection={
          <View style={[globalStyles.flexColumn]}>
            <View style={[globalStyles.flexRowAlCenter, globalStyles.mB3]}>
              <Text
                style={[
                  globalStyles.textSecondaryGreyHmedium14,
                  { fontSize: 12 },
                ]}
              >
                {Strings.SKU_X.replace('X', '')}
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].textPrimaryGrey },
                  ]}
                >
                  {item?.productVariant?.sku?.toString()}
                </Text>
              </Text>
              {/* {item?.collections?.includes(Strings.NEW.toLowerCase()) && (
                <NewTag
                  containerStyle={globalStyles.mL12}
                  textFontStyle={globalStyles.segoeUIBold8}
                />
              )} */}
              {item?.promotionIds?.map((item) => (
                <PromotionTag
                  promotionType={schemeResponse?.data?.promotionType}
                  baseQty={Number(schemeResponse?.data?.minimumQty)}
                  freeQty={Number(schemeResponse?.data?.qtyY)}
                  discount={Number(schemeResponse?.data?.discountPercentage)}
                  containerStyle={[globalStyles.mL8]}
                />
              ))}
            </View>
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {item?.divisionName
                ? `${_.startCase(_.camelCase(item?.divisionName))} - `
                : ''}
              {`${_.startCase(
                _.camelCase(item?.productVariant?.translations?.[0]?.name)
              )}`}
            </Text>
          </View>
        }
        secondSection={
          <View
            style={[globalStyles.flexRowAlCenterJcFlexStart, globalStyles.mT4]}
          >
            <View style={[globalStyles.flexRowAlBaselineJcStart]}>
              <Text style={[globalStyles.textSecondaryGreyHmedium14]}>
                {Strings.MOQ}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {` ${item?.minOrderQty}`}
              </Text>
            </View>
          </View>
        }
        thirdSection={
          <>
            <Divider style={[globalStyles.divider, globalStyles.mT14]} />
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.mT12,
              ]}
            >
              <View style={[globalStyles.flexRowAlBaselineJcStart]}>
                <Text style={[globalStyles.textSecondaryGreyHmedium14]}>
                  {Strings.PTS}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold18,
                    globalStyles.mL4,
                    { color: colors['lightTheme'].textPrimary },
                  ]}
                >
                  {getFormattedAmount(Number(item?.unitPrice))}
                </Text>
              </View>
              {item?.selected && Boolean(item?.selected) && (
                <QuantityHandlerButton
                  selectedOrder={item}
                  variant={AddToCartVariant.LIST}
                />
              )}
            </View>
          </>
        }
      />
    </View>
  );
};

export const OrderedProductsInfoCard = React.memo(OrderedProductInfoCardView);
