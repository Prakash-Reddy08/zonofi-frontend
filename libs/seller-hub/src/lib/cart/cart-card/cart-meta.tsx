import React from 'react';
import { ProductCardVariant, ProductVariant } from '@zonofi/zono-money-store';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';

interface CartMetaProps {
  variant: ProductCardVariant;
  product: ProductVariant;
  price: number;
}

export const CartMeta: React.FC<CartMetaProps> = ({
  variant,
  product,
  price,
}) => {
  return (
    <div className="cart-price-view">
      {variant !== ProductCardVariant.ADD_TO_OFFLINE_CART && (
        <span className="title title-color font-medium">{'Price:'}</span>
      )}
      <span className="title price-color font-semibold">
        {getFormattedAmount(price)}
      </span>
      {(variant === ProductCardVariant.ORDER_ADD ||
        variant === ProductCardVariant.ORDER_REPLACE ||
        variant === ProductCardVariant.ORDER_MAP) && (
        <>
          <span className="dot-view">{'•'}</span>
          <span className="title title-color font-medium">{'Margin:'}</span>
          <span className="title margin-color font-medium">
            {getFormattedAmount(product?.PTR - product?.price)}
          </span>
        </>
      )}
    </div>
  );
};
