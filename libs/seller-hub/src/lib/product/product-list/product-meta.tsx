import React from 'react';
import './product-list.scss';
import { ProductVariant } from '@zonofi/zono-money-store';
import { View, Text } from '../../common';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';

interface ProductMetaProps {
  product: ProductVariant;
  price: number;
}

export const ProductMeta: React.FC<ProductMetaProps> = ({ product, price }) => {
  return (
    <View className="product-price-view">
      <Text className="title title-color font-medium">{'Price:'}</Text>
      <Text className="title price-color font-medium">
        {getFormattedAmount(Number(price))}
      </Text>
      <Text className="dot-view">{'•'}</Text>
      <Text className="title title-color font-medium">{'Margin:'}</Text>
      <Text className="title margin-color font-medium">
        {getFormattedAmount(Number(product?.PTR) - Number(product?.price))}
      </Text>
    </View>
  );
};
