import { GradientView } from '@zonofi/shared';
import React from 'react';
import { ProductsModal } from '@zonofi/commerce-products-stack';

interface ProductsListScreenProps {}

export const ProductsListScreen: React.FC<ProductsListScreenProps> = () => {
  return (
    <GradientView>
      <ProductsModal />
    </GradientView>
  );
};
