import React, {
  useState,
  useMemo,
  useEffect,
} from 'react';
import CartSummary from '../cart-summary/cart-summary';
import { RecommendedProductsList } from './recommended-products-list';
import { OrderGenerationForm } from './order-generation-form';
import { mockProductsData } from './mock-products-data';
import {
  PoSummary,
  RecommendedProductsParams,
  RecommendedProductsResponse as Products,
  useAppSelector,
  getConfigByTableKey,
} from '@zonofi/seller-rtk-store';
import { DropDownOptions } from '@zonofi/shared';
interface Props {
  getProducts: (params: RecommendedProductsParams) => void;
  productsData: Products[];
  isProductsLoading: boolean;
  isProductsError: boolean;
  productsError: any;
  onOpenDrawer: (id: number) => void;
}

export const RecommendedProducts = ({
  getProducts,
  productsData,
  isProductsLoading,
  isProductsError,
  productsError,
  onOpenDrawer
}: Props) => {
  const columnConfig = useAppSelector(
    getConfigByTableKey('recommendedProducts')
  );

  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const [selectedCfa, setSelectedCfa] = useState<DropDownOptions | undefined>();

  const [inputData, setInputData] = useState(productsData);
  const isInputLoading = useMemo(() => isProductsLoading, [isProductsLoading]);
  const isInputError = useMemo(() => isProductsError, [isProductsError]);

  // side- effects
  useEffect(() => {
    setInputData(productsData);
  }, [productsData]);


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
      totalDiscount: 0,
      totalTax: inputData?.reduce(
        (tax, product) => tax + Number(product.taxApplied),
        0
      ) ?? 0,
      totalItemsCount: 954,
      grossOrderValue: 2051.39,
      grossOrderNumber: 1831.6,
    }),
    [inputData]
  );

  return (
    <>
      <OrderGenerationForm
        getProducts={getProducts}
        selectedCfa={selectedCfa}
        setSelectedCfa={setSelectedCfa}
      />
      <CartSummary
        summary={summaryData}
        isRecommended={true}
        selectedProducts={selectedProducts}
      />
      <RecommendedProductsList
        columnConfig={columnConfig}
        data={inputData ?? []}
        setData={setInputData}
        selectedIds={selectedProductIds}
        setSelectedIds={setSelectedProductIds}
        isLoading={isInputLoading}
        isError={isInputError}
        onOpenDrawer={onOpenDrawer}
        error={productsError}
        selectedCfa={selectedCfa}
      />
    </>
  );
};
