import React, { useState } from 'react';
import { View } from 'react-native';
import CartSummary from '../cart-summary/cart-summary';
import { RecommendedProductsList } from './recommended-products-list';
import { OrderGenerationForm } from './order-generation-form';
import { mockProductsData } from './mock-products-data';
import {
  PoSummary,
  RecommendedProductsResponse,
} from '@zonofi/seller-rtk-store';
import { RecommendedProductDetailsDrawer } from './recommended-product-details-drawer';

const summaryData = {
  totalSKUCount: 68,
  totalOrderValue: 1831.6,
  totalDiscount: 0,
  totalTax: 219.79,
  totalItemsCount: 954,
  grossOrderValue: 2051.39,
  grossOrderNumber: 1831.6,
  divisions: [],
  cfas: [],
  orderStates: '',
};

interface Props {
  getProducts: () => void;
  productResponse: any;
}

export const RecommendedProducts = ({
  getProducts,
  productResponse,
}: Props) => {
  const [inputResponse, setInputResponse] = useState<
    RecommendedProductsResponse[]
  >(productResponse.data ?? mockProductsData);

  // React.useEffect(() => {
  //   setInputResponse(productResponse.data);
  // }, [productResponse.data]);

  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);

  // Details drawer
  const [productDetailId, setproductDetailId] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const onOpenDrawer = (id: number) => {
    setIsOpen(true);
    setproductDetailId(id);
  };

  const onCloseDrawer = () => {
    setIsOpen(false);
    setproductDetailId(0);
  };

  return (
    <>
      <OrderGenerationForm getProducts={getProducts} />
      <CartSummary
        summary={summaryData}
        selectedIds={selectedProductIds}
        isRecommended={true}
      />
      <RecommendedProductsList
        data={inputResponse}
        setData={setInputResponse}
        selectedIds={selectedProductIds}
        setSelectedIds={setSelectedProductIds}
        // isLoading={productResponse.isLoading || productResponse.isFetching}
        isLoading={false}
        onOpenDrawer={onOpenDrawer}
      />
      <RecommendedProductDetailsDrawer
        open={isOpen}
        closeDrawer={onCloseDrawer}
        selectedId={productDetailId}
      />
    </>
  );
};
