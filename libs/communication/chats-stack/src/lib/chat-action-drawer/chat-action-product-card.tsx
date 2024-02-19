import React from 'react';
import { Product } from '@zonofi/seller-rtk-store';
import { ThemeContext, colors } from '@zonofi/shared';

export const ChatActionProductCard: React.FC<{
  product: Product;
}> = ({ product }) => {
  const { theme } = React.useContext(ThemeContext);
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        border: '1px solid #dfe0e0',
        borderRadius: 4,
        padding: 10,
        paddingTop: 12,
        paddingBottom: 12,
        marginBottom: 10,
      }}
    >
      <span
        style={{
          ...theme.fontConfig.regular,
          color: colors.gray.primary,
          fontSize: 12,
        }}
      >
        SKU: {product?.productVariants?.[0]?.sku}
      </span>
      <span style={{ ...theme.fontConfig.regular }}>
        {product?.productVariants?.[0]?.name}
      </span>
      <div
        style={{
          display: 'flex',
          borderBottom: '1px solid ' + colors.gray.primary,
        }}
      >
        <span
          style={{
            marginRight: 5,
            ...theme.fontConfig.regular,
            color: colors.gray.primary,
          }}
        >
          MOQ: {product?.productVariants?.[0]?.minOrderQty}
        </span>
        <span
          style={{
            marginRight: 5,
            ...theme.fontConfig.regular,
            color: colors.gray.primary,
          }}
        >
          Margin: {product?.productVariants?.[0]?.margin}
        </span>
        <span
          style={{
            marginRight: 5,
            ...theme.fontConfig.regular,
            color: colors.gray.primary,
          }}
        >
          Tax: {product?.productVariants?.[0]?.taxCategory?.name}
        </span>
      </div>
    </div>
  );
};
