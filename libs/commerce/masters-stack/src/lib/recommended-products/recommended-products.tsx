import React, { useState } from 'react';
import { View } from 'react-native';
import CartSummary from '../cart-summary/cart-summary';
import { RecommendedProductsList } from './recommended-products-list';
import { OrderGenerationForm } from './order-generation-form';
import { mockProductsData } from './mock-products-data';
import { RecommendedProductsResponse } from '@zonofi/seller-rtk-store';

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

interface Props {
  getProducts: () => void;
  productResponse: any;
}

export const RecommendedProducts = ({
  getProducts,
  productResponse,
}: Props) => {
  const [inputResponse, setInputResponse] = useState(
    productResponse.data ?? []
  );
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);
  return (
    <>
      {/* Todo OrderGenerationForm */}
      {/* Todo Summary Header */}
      {/* Todo RecommendedProductsList */}
      <OrderGenerationForm getProducts={getProducts} />
      {/* @ts-ignore */}
      <CartSummary {...summaryProps} />
      <RecommendedProductsList
        data={inputResponse}
        setData={setInputResponse}
        // selectedIds={selectedProductIds}
        // setSelectedIds={setSelectedProductIds}
        isLoading={productResponse.isLoading || productResponse.isFetching}
      />
    </>
  );
};
