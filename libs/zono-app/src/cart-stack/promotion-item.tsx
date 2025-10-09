import { Scheme } from '@zonofi/seller-rtk-store';
import React from 'react';
import { SchemeTypes } from '../types';
import { Strings } from '../locales';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';
import { i18nService } from '@zonofi/i18n';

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
            savings: `${i18nService.getCurrencySymbol()} ${savings}`,
          };
          break;
        case SchemeTypes.PRODUCTDISCOUNT:
          promotion = {
            offer: Strings.X_PERCENT_DISC.replace(
              'X',
              discountPercentage.toString()
            ),
            order: Strings.EARNED_ON_ORDER_WRTH,
            savings: `${i18nService.getCurrencySymbol()} ${savings}`,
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
