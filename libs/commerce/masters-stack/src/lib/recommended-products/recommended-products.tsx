import React, { useState, useMemo, useEffect } from 'react';
import CartSummary from '../cart-summary/cart-summary';
import { RecommendedProductsList } from './recommended-products-list';
import { OrderGenerationForm } from './order-generation-form';
import {
  RecommendedProductsParams,
  useAppSelector,
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  RecommendedProducts as Products,
} from '@zonofi/seller-rtk-store';
import { DropDownOptions } from '@zonofi/shared';
interface Props {
  onOpenDrawer: (id: number) => void;
  fetchRecProducts: any;
  products: Products[];
  isLoading: boolean;
  isError: boolean;
  error: any;
  pageNo: number;
  pageSize: number;
}

export const RecommendedProducts = ({
  onOpenDrawer,
  fetchRecProducts,
  products,
  isLoading,
  isError,
  error,
  pageNo,
  pageSize,
}: Props) => {
  const columnConfig = useAppSelector(
    getConfigByTableKey('recommendedProducts')
  );

  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const [selectedCfa, setSelectedCfa] = useState<DropDownOptions | undefined>();
  const [inputData, setInputData] = useState(products ?? []);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const getProducts = (params: RecommendedProductsParams) => {
    fetchRecProducts({
      workspaceId: selectedPrincipal?.sellerId,
      params,
    });
  };

  const selectedProducts = useMemo(
    () =>
      selectedProductIds.map((id) => ({
        productVariantId: id,
        quantity:
          inputData.find((product) => product.productVariantId === id)
            ?.recommendedQty || 0,
      })),
    [selectedProductIds, inputData]
  );

  const summaryData = useMemo(
    () => ({
      totalSKUCount: inputData?.length ?? 0,
      totalOrderValue:
        inputData?.reduce(
          (orderValue, product) => orderValue + Number(product.unitPrice),
          0
        ) ?? 0,
      totalDiscount:
        inputData?.reduce(
          (discount, product) =>
            discount + Number(product?.adjustments?.[0]?.lineDiscount ?? 0),
          0
        ) ?? 0,
      totalTax:
        inputData?.reduce(
          (tax, product) => tax + Number(product.taxApplied),
          0
        ) ?? 0,
    }),
    [inputData]
  );

  // side- effects
  useEffect(() => {
    setInputData(products ?? []);
    setSelectedProductIds([]);
  }, [products]);

  return (
    <>
      <OrderGenerationForm
        pageNo={pageNo}
        pageSize={pageSize}
        getProducts={getProducts}
        selectedCfa={selectedCfa}
        setSelectedCfa={setSelectedCfa}
      />
      {!isLoading && !isError && (
        <CartSummary
          summary={summaryData}
          isRecommended={true}
          selectedProducts={selectedProducts}
        />
      )}
      <RecommendedProductsList
        // @ts-ignore
        columnConfig={columnConfig}
        data={inputData}
        setData={setInputData}
        selectedIds={selectedProductIds}
        setSelectedIds={setSelectedProductIds}
        isLoading={isLoading}
        isError={isError}
        onOpenDrawer={onOpenDrawer}
        error={error}
        selectedCfa={selectedCfa}
      />
    </>
  );
};
