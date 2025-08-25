import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import {
  ProductVariants,
  getSelectedIds,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { PromotionTag } from '../../cart-stack';
import { colors, globalStyles } from '../../styles';
import { formatToIndianCurrency } from '../../helpers';
import { ACTUAL_WIDTH } from '../../constants';
import { NewTag, ProductImageCard, Text } from '../../common';
import { Strings } from '../../locales';
type CampaignProductItemProps = {
  item: ProductVariants;
  onCampaignProductPress?: (id: number) => void;
  isDisable?: boolean;
  iconRequire?: boolean;
  topSpace?: boolean;
  requireBorder?: boolean;
  isLast?: boolean;
  showBottomSpace?: boolean;
};

export const CampaignProductItem: React.FC<CampaignProductItemProps> = ({
  item,
  onCampaignProductPress = () => {},
  isDisable = false,
  iconRequire = true,
  topSpace = true,
  requireBorder = true,
  isLast = false,
  showBottomSpace = true,
}) => {
  const selectedIds = useAppSelector(getSelectedIds);
  const isSelected = selectedIds?.some(
    (selectedItem) => selectedItem === item.productVariantId,
  );

  const ProductDetailsData = [
    {
      label: Strings.PTS,
      value: ` ${Strings.RUPEE_SIGN}${formatToIndianCurrency(
        (Number(item?.price) / 100).toFixed(
          Number.isInteger(Number(item?.price) / 100) ? 0 : 2,
        ),
      )}`,
    },
    {
      label: Strings.PTR,
      value: ` ${Strings.RUPEE_SIGN}${formatToIndianCurrency(
        (Number(item?.PTR) / 100).toFixed(
          Number.isInteger(Number(item?.PTR) / 100) ? 0 : 2,
        ),
      )}`,
    },
    {
      label: Strings.MOQ_2,
      value: item?.minOrderQty,
    },
  ];

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onCampaignProductPress?.(Number(item?.productVariantId))}
      disabled={isDisable}
    >
      <View
        style={[
          globalStyles.flexRow,
          globalStyles.p14,
          requireBorder && globalStyles.borderRd12,
          isLast && globalStyles.borderRdBottom12,
          !isLast && showBottomSpace && globalStyles.mB10,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <ProductImageCard
          isSelected={isSelected}
          iconRequire={iconRequire}
          source={item?.assets[0]?.redirectUrl}
        />

        <View style={[globalStyles.mL15]}>
          <View style={[globalStyles.alignItemsFlexStart]}>
            {item?.collections?.includes(Strings.NEW.toLowerCase()) && (
              <NewTag />
            )}
            <View style={[globalStyles.flexRowAlCenter, globalStyles.gap10]}>
              {item?.promotions?.slice(0, 2)?.map((promo, index) => (
                <PromotionTag
                  key={index}
                  promotionType={promo?.promotionType}
                  baseQty={promo?.minQtyASC || 0}
                  freeQty={promo?.freeQtyASC || 0}
                  discount={Number(promo?.discount) || 0}
                />
              ))}
              {item?.promotions && item?.promotions?.length > 2 && (
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold12,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >{`+${Number(item?.promotions?.length) - 2}`}</Text>
              )}
            </View>
          </View>

          <Text
            style={[
              globalStyles.ttHovesMedium16,
              {
                color: colors['lightTheme'].secondaryBlack,
                width: ACTUAL_WIDTH * 0.6,
                opacity: isSelected ? 1 : 0.6,
              },
            ]}
            numberOfLines={2}
          >
            {item?.name}
          </Text>

          <View>
            {ProductDetailsData.map((detail, index) => (
              <View key={index} style={[globalStyles.flexRowAlCenter]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    {
                      color: colors['lightTheme'].textSecondary,
                      opacity: isSelected ? 1 : 0.7,
                    },
                  ]}
                >
                  {`${detail.label} : `}
                </Text>
                <Text
                  style={[
                    detail.label === Strings.MOQ_2
                      ? globalStyles.ttHovesMedium12
                      : globalStyles.ttHovesMedium16,
                    {
                      color: colors['lightTheme'].secondaryBlack,
                      opacity: isSelected ? 1 : 0.6,
                    },
                  ]}
                >
                  {detail.value}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
