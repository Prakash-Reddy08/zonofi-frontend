import React from 'react';
import './TopAndBottomProducts.scss';
import { TopProducts } from './tables/top-products';
import { BottomProducts } from './tables/bottom-products';

export const TopAndBottomProducts: React.FC = () => {
  return (
    <div className="top-and-bottom-customers-root">
      <TopProducts />
      <BottomProducts />
    </div>
  );
};
