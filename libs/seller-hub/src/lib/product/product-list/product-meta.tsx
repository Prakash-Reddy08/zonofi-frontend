import React from 'react';
import './product-list.scss';
import { ProductCardVariant, ProductVariant } from '@zonofi/zono-money-store';
import { View, Text } from '../../common';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';

interface ProductMetaProps {
  variant: ProductCardVariant;
  product: ProductVariant;
  price: number;
}

export const ProductMeta: React.FC<ProductMetaProps> = ({
  variant,
  product,
  price,
}) => {
  return (
    <View className="product-price-view">
      <Text className="title title-color font-medium">{'Price:'}</Text>
      <Text className="title price-color font-medium">
        {getFormattedAmount(Number(price))}
      </Text>
      {(variant === ProductCardVariant.ORDER_ADD ||
        variant === ProductCardVariant.ORDER_REPLACE ||
        variant === ProductCardVariant.ORDER_MAP) && (
        <>
          <Text className="dot-view">{'•'}</Text>
          <Text className="title title-color font-medium">{'Margin:'}</Text>
          <Text className="title margin-color font-medium">
            {getFormattedAmount(Number(product?.PTR) - Number(product?.price))}
          </Text>
        </>
      )}
    </View>
  );
};
