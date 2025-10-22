import React from 'react';
import './view-selected-share.scss';
import { View, Text } from '../../common';
import {
  getSelectedProducts,
  ProductCardVariant,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ProductCard } from '../product-card/product-card';
import { SVGS } from '../../assets';

interface ViewShareSelectedProps {}

export const ViewSelectedShare: React.FC<ViewShareSelectedProps> = () => {
  const selectedProducts = useAppSelector(getSelectedProducts);
  return (
    <View className="view-selected-share">
      <View className="view-selected-share-header">
        <img src={SVGS.Products} alt="products-icon" />
        <Text className="view-selected-share-header-text font-bold">
          {selectedProducts?.length} items
        </Text>
      </View>
      <View className="view-selected-share-wrapper">
        <View className="view-selected-share-wrapper-content">
          {selectedProducts?.map((product) => {
            return (
              <ProductCard
                key={product.id}
                variant={ProductCardVariant.VIEW_PRODUCT}
                product={product}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
};
