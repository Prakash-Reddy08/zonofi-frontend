import { View } from 'react-native';
import { ThreeVerticalSectionsCard } from '../bottom-navigation-stack';
import { colors, globalStyles } from '../styles';
import { ACTUAL_WIDTH } from '../constants';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
  useLazyGetSchemeQuery,
  dispatch,
  updateReOrderProductList,
  getReOrderProductsList,
  ComOrderDataLine,
  getWorkspaceId,
} from '@zonofi/seller-rtk-store';
import { CheckBox, Text } from '../common';
import { PromotionTag } from '../cart-stack';
import { getFormattedAmount } from '@zonofi/common';
import React, { useEffect, useState } from 'react';
import _ from 'lodash';
import { Strings } from '../locales';
interface OrderedProductInfoCardViewProps {
  item: ComOrderDataLine;
  index?: number;
}
const OrderedProductInfoCardView: React.FC<OrderedProductInfoCardViewProps> = ({
  item,
  index,
}) => {
  const [fetchScheme, schemeResponse] = useLazyGetSchemeQuery();

  const productsList = useAppSelector(getReOrderProductsList);

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;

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
      (i) => i?.productVariantId === item?.productVariantId && i?.selected,
    );
    setItemSelected(isItemIncludes?.length > 0);
  }, [productsList]);

  const handleCheck = (checked) => {
    if (!checked) {
      const newData = productsList?.map((i) => {
        if (item?.productVariantId === i?.productVariantId) {
          return { ...i, selected: true };
        } else {
          return i;
        }
      });
      dispatch(updateReOrderProductList(newData));
    } else {
      const newData = productsList?.map((i) => {
        if (item?.productVariantId === i?.productVariantId) {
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
    borderColor: colors['lightTheme'].black,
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
        isShowDefaultContainerStyle={false}
        containerStyles={[
          globalStyles.mV6,
          {
            flex: 1,
          },
        ]}
        firstSection={
          <View style={[globalStyles.flexColumn, globalStyles.mT2]}>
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
                  {item?.skuCode?.toString()}
                </Text>
              </Text>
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
                globalStyles.mT4,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {`${_.startCase(_.camelCase(item?.title))}`}
            </Text>
          </View>
        }
        secondSection={
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.mT8,
              { width: ACTUAL_WIDTH * 0.6 },
              globalStyles.flexWrap,
            ]}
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
                {` ${item?.moq}`}
              </Text>
            </View>
            <View style={[globalStyles.flexRowAlBaselineJcStart]}>
              <Text style={[globalStyles.textSecondaryGreyHmedium14]}>
                {Strings.PTS}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {` : ${getFormattedAmount(Number(item?.price))}`}
              </Text>
            </View>
            <View style={[globalStyles.flexRowAlBaselineJcStart]}>
              <Text style={[globalStyles.textSecondaryGreyHmedium14]}>
                {Strings.QUANTITY}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].secondaryBlack },
                ]}
              >
                {` : ${getFormattedAmount(Number(item?.quantity))}`}
              </Text>
            </View>
          </View>
        }
      />
    </View>
  );
};

export const OrderedProductsInfoCard = React.memo(OrderedProductInfoCardView);
