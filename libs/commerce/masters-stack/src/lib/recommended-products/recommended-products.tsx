import React, { useState, useRef, useMemo } from 'react';
import CartSummary from '../cart-summary/cart-summary';
import { RecommendedProductsList } from './recommended-products-list';
import { OrderGenerationForm } from './order-generation-form';
import { mockProductsData } from './mock-products-data';
import {
  PoSummary,
  RecommendedProductsParams,
  RecommendedProductsResponse as Products,
} from '@zonofi/seller-rtk-store';
import { RecommendedProductDetailsDrawer } from './recommended-product-details-drawer';
interface Props {
  getProducts: (params: RecommendedProductsParams) => void;
  productsData: Products[];
  isProductsLoading: boolean;
}

export const RecommendedProducts = ({
  getProducts,
  productsData,
  isProductsLoading,
}: Props) => {
  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const productsWithQty = useRef<{ [key: number]: number }>(
    []?.reduce(
      (acc: any, product: Products) => ({
        ...acc,
        [product.productVariantId]: product.recommendedQty,
      }),
      {}
    )
  );

  const updateRecommendedQnty = (
    productVariantId: number,
    quantity: string
  ) => {
    productsWithQty.current[productVariantId] = Number(quantity);
  };

  // Details Drawer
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

  // side- effects
  React.useEffect(() => {
    if (productsData) {
      productsWithQty.current =
        productsData?.reduce(
          (acc: any, product: Products) => ({
            ...acc,
            [product.productVariantId]: product.recommendedQty,
          }),
          {}
        ) ?? {};
    }
  }, [productsData]);

  console.log('productsWithQty => ', productsWithQty.current);
  const selectedProduct = useMemo(
    () =>
      selectedProductIds.map((id) => ({
        productVariantId: id,
        quantity: productsWithQty.current[id],
      })),
    [selectedProductIds]
  );

  const summaryData = useMemo(
    () => ({
      totalSKUCount: productsData?.length ?? 0,
      totalOrderValue:
        productsData?.reduce(
          (orderValue, product) => orderValue + Number(product.unitPrice),
          0
        ) ?? 0,
      totalDiscount: 0,
      totalTax: 219.79,
      totalItemsCount: 954,
      grossOrderValue: 2051.39,
      grossOrderNumber: 1831.6,
    }),
    [productsData]
  );

  return (
    <>
      <OrderGenerationForm getProducts={getProducts} />
      <CartSummary
        summary={summaryData}
        isRecommended={true}
        selectedProducts={selectedProduct}
      />
      <RecommendedProductsList
        data={productsData ?? []}
        selectedIds={selectedProductIds}
        setSelectedIds={setSelectedProductIds}
        isLoading={isProductsLoading}
        onOpenDrawer={onOpenDrawer}
        updateRecommendedQnty={updateRecommendedQnty}
      />
      <RecommendedProductDetailsDrawer
        open={isOpen}
        closeDrawer={onCloseDrawer}
        selectedId={productDetailId}
      />
    </>
  );
};
