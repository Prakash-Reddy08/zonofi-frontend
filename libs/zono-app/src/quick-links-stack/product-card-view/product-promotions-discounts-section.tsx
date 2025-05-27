import React from 'react';
import { View } from 'react-native';
import { Text, TouchableEvent } from '../../common';
import { globalStyles, colors } from '../../styles';
import { PromotionTag } from '../../cart-stack';
import { LineDiscountDetails } from '../../order-stack';
import { Strings } from '../../constants';
import { ProductCardType } from '../../types';
import { POLineData, ProductVariants } from '@zonofi/seller-rtk-store';

interface ProductPromotionsAndDiscountsSectionProps {
  item: ProductVariants;
  lineData?: POLineData;
  type: ProductCardType;
  isPriceOrDiscountEdit: boolean;
  onAddDiscount?: (data: POLineData) => void;
  onRemoveDiscount?: (data: POLineData) => void;
}

export const ProductPromotionsAndDiscountsSection: React.FC<
  ProductPromotionsAndDiscountsSectionProps
> = ({
  item,
  lineData,
  type,
  isPriceOrDiscountEdit,
  onAddDiscount,
  onRemoveDiscount,
}) => {
  return (
    <View>
      <View
        style={[
          globalStyles.flexRowAlCenter,
          globalStyles.gap4,
          globalStyles.flexWrap,
          globalStyles.mT4,
        ]}
      >
        {item?.promotions?.slice(0, 2)?.map((promotion) => (
          <PromotionTag
            key={promotion?.id || promotion?.name}
            productType={type}
            promotionType={promotion?.promotionType}
            promotionName={promotion?.name}
            baseQty={promotion?.minQtyASC}
            freeQty={promotion?.freeQtyASC}
            discount={Number(promotion?.discount)}
            containerStyle={[
              (type === ProductCardType.CATALOGUE ||
                type === ProductCardType.ORDER) &&
                globalStyles.pH0,
            ]}
          />
        ))}

        {item?.promotions && item?.promotions?.length > 2 && (
          <Text
            style={[
              globalStyles.ttHovesDemiBold12,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {`+${item?.promotions?.length - 2}`}
          </Text>
        )}

        {isPriceOrDiscountEdit && !lineData?.lineDiscount?.discount && (
          <>
            {!!item?.promotions?.length && (
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  globalStyles.mH4,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {Strings.DOT_SEPERATOR_M}
              </Text>
            )}

            <TouchableEvent
              onPress={() => lineData && onAddDiscount?.(lineData)}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {Strings.PLUS_DISCOUNT}
              </Text>
            </TouchableEvent>
          </>
        )}
      </View>

      {!!lineData?.lineDiscount?.discount && (
        <View style={[globalStyles.mV2]}>
          <LineDiscountDetails
            discount={lineData?.lineDiscount}
            price={lineData?.unitPrice}
            qnty={lineData?.quantity}
            isEdit={isPriceOrDiscountEdit}
            onRemoveDiscount={() => onRemoveDiscount?.(lineData)}
          />
        </View>
      )}
    </View>
  );
};
