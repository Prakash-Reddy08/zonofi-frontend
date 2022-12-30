import { colors, LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import React from 'react';
import { ProductsModal } from '@zonofi/commerce-products-stack';

interface ProductsListScreenProps {}

export const ProductsListScreen: React.FC<ProductsListScreenProps> = () => {
  return (
    <LinearGradientCard
      colors={[
        colors.backgroundLinearGradient.firstColor,
        colors.backgroundLinearGradient.secondColor,
      ]}
    >
      <ProductsModal />
    </LinearGradientCard>
  );
};
