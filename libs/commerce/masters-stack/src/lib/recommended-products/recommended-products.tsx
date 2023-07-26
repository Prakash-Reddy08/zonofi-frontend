import React from 'react';
import { View } from 'react-native';
import CartSummary from '../cart-summary/cart-summary';
import { RecommendedProductsList } from './recommended-products-list';
import { OrderGenerationForm } from './order-generation-form';
import { mockProductsData } from './mock-products-data';

const summaryProps = {
  summary: {
    totalSKUCount: 68,
    totalOrderValue: 1831.6,
    totalDiscount: 0,
    totalTax: 219.79,
    totalItemsCount: 954,
    grossOrderValue: 2051.39,
    grossOrderNumber: 1831.6,
  },
  selectedIds: [],
  isRecommended: true,
};

export const RecommendedProducts = () => {
  return (
    <>
      {/* Todo OrderGenerationForm */}
      {/* Todo Summary Header */}
      {/* Todo RecommendedProductsList */}
      <OrderGenerationForm/>
      {/* @ts-ignore */}
      <CartSummary {...summaryProps} />
      <RecommendedProductsList data={mockProductsData}/>
    </>
  );
};
