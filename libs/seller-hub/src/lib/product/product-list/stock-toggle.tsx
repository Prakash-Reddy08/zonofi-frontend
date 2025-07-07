import React from 'react';
import './product-list.scss';
import { ProductVariant } from '@zonofi/zono-money-store';
import { View, Text } from '../../common';
import { Switcher } from '../../components';

interface StockToggleProps {
  product: ProductVariant;
  toggleProductAvaiablity?: (product: ProductVariant) => void;
}

export const StockToggle: React.FC<StockToggleProps> = ({
  product,
  toggleProductAvaiablity,
}) => {
  return (
    <View className="product-card-stock">
      <Switcher
        checked={product.stock < 0}
        onChange={() => toggleProductAvaiablity?.(product)}
      />
      <Text className="product-card-stock-text font-regular">{'Stock'}</Text>
    </View>
  );
};
