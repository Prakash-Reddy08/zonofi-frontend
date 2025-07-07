import React from 'react';
import './product-list.scss';
import { ProductVariant } from '@zonofi/zono-money-store';
import { View, Text } from '../../common';
import { Switcher } from '../../components';
import { isNull } from 'lodash';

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
      <Text className="product-card-stock-text font-regular">{`Stock ${
        product.stock > 0 && !isNull(product.stock) ? 'in' : 'out'
      }`}</Text>
      <Switcher
        checked={product.stock > 0}
        onChange={() => toggleProductAvaiablity?.(product)}
        switcherStyles={{
          noSelectBg: '#f0f0f0',
          thumbColor: '#8C8C8C',
          switchSize: { width: 64, height: 36 },
          thumbSize: { width: 30, height: 30 },
          checkedTransform: 'translateX(30px)',
        }}
      />
    </View>
  );
};
