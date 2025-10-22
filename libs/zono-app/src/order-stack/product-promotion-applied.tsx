import { Scheme } from '@zonofi/seller-rtk-store';
import React from 'react';
import { SchemeTypes } from '../types';
import { Strings } from '../locales';
import { colors, globalStyles } from '../styles';
import { Text } from '../common';
import { i18nService } from '@zonofi/i18n';

interface ProductPromotionProps {
  scheme: Scheme;
  savings?: number;
  unitPrice: string;
  linePrice: string;
}

export const ProductPromotionApplied: React.FC<ProductPromotionProps> = ({
  scheme,
  savings,
  unitPrice,
  linePrice,
}) => {
  const getPromotionText = () => {
    let promotion = { offer: '', order: '', savings: '' };

    if (scheme) {
      const { promotionType, qtyY, discountPercentage, minimumQty } = scheme;
      const discount = Number(unitPrice) * Number(qtyY);
      const total = discountPercentage * Number(linePrice);
      switch (promotionType) {
        case SchemeTypes.BUYXGETY:
          promotion = {
            offer: Strings.X_FREE.replace('X', qtyY.toString()),
            order: Strings.PRODUCTS_EARNED_WRTH,
            savings: `${i18nService.getCurrencySymbol()} ${discount}`,
          };
          break;
        case SchemeTypes.PRODUCTDISCOUNT:
          promotion = {
            offer: Strings.X_PERCENT_OFF.replace(
              'X',
              discountPercentage.toString()
            ),
            order: Strings.TOTAL_APPLIED,
            savings: `${i18nService.getCurrencySymbol()} ${total}`,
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
