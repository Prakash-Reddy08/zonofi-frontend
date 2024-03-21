import { ProductVariants } from '@zonofi/seller-rtk-store';
import {
  SchemeTypes,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useMemo } from 'react';

interface ProductCardProps {
  product: ProductVariants;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { theme } = React.useContext(ThemeContext);

  const promotion = useMemo(() => {
    if (product?.promotions?.length > 0) {
      const item = product?.promotions[0];
      if (item.promotionType === SchemeTypes.BUYXGETY) {
        return `Order ${item.minQtyASC} quantity and get ${item.freeQtyASC} free`;
      } else {
        return `Order ${item.minQtyASC} quantity, get ${item.discount}% off`;
      }
    }
    return '';
  }, [product?.promotions]);

  return (
    <div className="product-search-card">
      <div>
        <div
          className="name"
          style={{ ...theme.fontConfig.regular, color: theme.text.primary }}
        >
          {product.name}
        </div>
        <div
          className="sub-text"
          style={{ ...theme.fontConfig.regular, color: colors.gray.primary }}
        >
          {`PTS: ${getFormattedAmount(product?.price)} | MOQ: ${
            product?.minOrderQty
          } | SKU Code: ${product?.sku}`}
        </div>
        {!_.isEmpty(promotion) && (
          <div
            className="sub-text"
            style={{ ...theme.fontConfig.regular, color: '#5B3EF4' }}
          >
            {promotion}
          </div>
        )}
      </div>
    </div>
  );
};
