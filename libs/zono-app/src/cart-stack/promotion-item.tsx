import { Scheme } from '@zonofi/seller-rtk-store';
import React from 'react';
import { SchemeTypes } from '../types';
import { Strings } from '../constants';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../styles';

interface PromotionItemProps {
  scheme: Scheme;
  savings?: number;
}

export const PromotionItem: React.FC<PromotionItemProps> = ({
  scheme,
  savings,
}) => {
  const getPromotionText = () => {
    let promotion = { offer: '', order: '', savings: '' };
    if (scheme) {
      const { promotionType, qtyY, discountPercentage } = scheme;
      switch (promotionType) {
        case SchemeTypes.BUYXGETY:
          promotion = {
            offer: Strings.X_FREE.replace('X', qtyY.toString()),
            order: Strings.PRODUCTS_EARNED_WRTH,
            savings: Strings.RUPEE_X.replace('X', savings.toLocaleString()),
          };
          break;
        case SchemeTypes.PRODUCTDISCOUNT:
          promotion = {
            offer: Strings.X_PERCENT_DISC.replace(
              'X',
              discountPercentage.toString()
            ),
            order: Strings.EARNED_ON_ORDER_WRTH,
            savings: Strings.RUPEE_X.replace('X', savings.toLocaleString()),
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
    <View style={[globalStyles.flexRowAlCenter]}>
      <Text
        style={[
          globalStyles.poppinSemiBold10,
          { color: colors['lightTheme'].middleGreen },
        ]}
      >
        {promotion?.offer}
      </Text>
      <Text
        style={[
          globalStyles.poppinMedium10,
          globalStyles.mH4,
          { color: colors['lightTheme'].grey },
        ]}
      >
        {promotion?.order}
      </Text>
      <Text
        style={[
          globalStyles.poppinSemiBold10,
          { color: colors['lightTheme'].middleGreen },
        ]}
      >
        {promotion?.savings}
      </Text>
    </View>
  );
};
