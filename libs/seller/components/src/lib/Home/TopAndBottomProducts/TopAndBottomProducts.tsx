import React from 'react';
import './TopAndBottomProducts.scss';
import { TopProducts } from './tables/top-products';
import { BottomProducts } from './tables/bottom-products';

export const TopAndBottomProducts: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  return (
    <div className="top-and-bottom-customers-root">
      <TopProducts startDate={startDate} endDate={endDate} />
      <BottomProducts startDate={startDate} endDate={endDate} />
    </div>
  );
};
