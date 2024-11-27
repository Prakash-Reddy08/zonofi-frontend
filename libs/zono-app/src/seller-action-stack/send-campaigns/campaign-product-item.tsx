import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { NewTag, Text } from '../../common';
import { PromotionTag } from '../../cart-stack';
import {
  ProductVariants,
  getSelectedIds,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import Icon from 'react-native-easy-icon';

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
    (selectedItem) => selectedItem === item.productVariantId
  );

  const ProductPriceData = [
    {
      label: Strings.PTS,
      value: (Number(item?.price) / 100).toFixed(
        Number.isInteger(Number(item?.price) / 100) ? 0 : 2
      ),
      isCurrency: true,
    },
    {
      label: Strings.PTR,
      value: (Number(item?.PTR) / 100).toFixed(
        Number.isInteger(Number(item?.PTR) / 100) ? 0 : 2
      ),
      isCurrency: true,
    },
    {
      label: Strings.MOQ_2,
      value: item?.minOrderQty,
      isCurrency: false,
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
        {iconRequire && (
          <Icon
            type="material-community"
            name={isSelected ? 'checkbox-marked' : 'checkbox-blank-outline'}
            color={
              isSelected
                ? colors['lightTheme'].brandiesBlue
                : colors['lightTheme'].textSecondaryGRey
            }
            size={16}
            style={globalStyles.mR12}
          />
        )}

        <View>
          <View style={{ alignItems: 'flex-start' }}>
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
                width: ACTUAL_WIDTH * 0.75,
              },
            ]}
          >
            {item?.name}
          </Text>

          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              { width: ACTUAL_WIDTH * 0.75 },
            ]}
          >
            {ProductPriceData?.map(({ label, value, isCurrency }, index) => (
              <React.Fragment key={index}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].textSecondary },
                  ]}
                >
                  {`${label}: `}
                  <Text style={{ color: colors['lightTheme'].secondaryBlack }}>
                    {isCurrency ? `${Strings.RUPEE_SIGN}${value}` : value}
                  </Text>
                </Text>
                {index < 2 && <Text>{Strings.DOT_SEPERATOR_M}</Text>}
              </React.Fragment>
            ))}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};
