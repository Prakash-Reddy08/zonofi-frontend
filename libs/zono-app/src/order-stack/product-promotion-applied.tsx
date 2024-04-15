import { LineData, POLines, Scheme } from '@zonofi/seller-rtk-store';
import React from 'react';
import { SchemeTypes } from '../types';
import { Strings } from '../constants';
import { Text } from 'react-native';
import { colors, globalStyles } from '../styles';

interface ProductPromotionProps {
  scheme: Scheme;
  savings?: number;
  item?: LineData | POLines;
}

export const ProductPromotionApplied: React.FC<ProductPromotionProps> = ({
  scheme,
  savings,
  item,
}) => {
  console.log('schemes', scheme);
  console.log('item', item);

  const getPromotionText = () => {
    let promotion = { offer: '', order: '', savings: '' };

    if (scheme) {
      const { promotionType, qtyY, discountPercentage, minimumQty } = scheme;
      const discount = Number(item.unitPrice) * Number(qtyY);
      const total = (discountPercentage / 100) * Number(item?.linePrice);
      switch (promotionType) {
        case SchemeTypes.BUYXGETY:
          promotion = {
            offer: Strings.X_FREE.replace('X', qtyY.toString()),
            order: Strings.PRODUCTS_EARNED_WRTH,
            savings: Strings.RUPEE_X.replace('X', discount?.toString()),
          };
          break;
        case SchemeTypes.PRODUCTDISCOUNT:
          promotion = {
            offer: Strings.X_PERCENT_OFF.replace(
              'X',
              discountPercentage.toString()
            ),
            order: Strings.TOTAL_APPLIED,
            savings: Strings.RUPEE_X.replace('X', total?.toString()),
          };
          break;
        default:
          break;
      }
    }
    return promotion;
  };

  const promotion = getPromotionText();

  return (
    <Text
      style={[
        globalStyles.ttHovesMedium14,
        globalStyles.mH4,
        { color: colors['lightTheme'].textSecondary },
      ]}
    >
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          { color: colors['lightTheme'].checkGreen },
        ]}
      >
        {promotion?.offer}
      </Text>
      {promotion?.order}
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          { color: colors['lightTheme'].checkGreen },
        ]}
      >
        {promotion?.savings}
      </Text>
    </Text>
  );
};
