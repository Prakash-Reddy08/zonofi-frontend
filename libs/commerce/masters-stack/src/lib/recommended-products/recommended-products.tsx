import React, {
  useState,
  useMemo,
  useEffect,
  Dispatch,
  SetStateAction,
} from 'react';
import CartSummary from '../cart-summary/cart-summary';
import { RecommendedProductsList } from './recommended-products-list';
import { OrderGenerationForm } from './order-generation-form';
import {
  RecommendedProductsParams,
  useAppSelector,
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  useLazyGetRecommendedProductsQuery,
} from '@zonofi/seller-rtk-store';
import { DropDownOptions } from '@zonofi/shared';
interface Props {
  onOpenDrawer: (id: number) => void;
  pageNo: number;
  pageSize: number;
  setStartRecord: Dispatch<SetStateAction<number>>;
  setEndRecord: Dispatch<SetStateAction<number>>;
  setTotalRecord: Dispatch<SetStateAction<number>>;
}

export const RecommendedProducts = ({
  onOpenDrawer,
  pageNo,
  pageSize,
  setStartRecord,
  setEndRecord,
  setTotalRecord,
}: Props) => {
  const columnConfig = useAppSelector(
    getConfigByTableKey('recommendedProducts')
  );
  const [fetchProducts, productsResponse] =
    useLazyGetRecommendedProductsQuery();
  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const [selectedCfa, setSelectedCfa] = useState<DropDownOptions | undefined>();
  const [inputData, setInputData] = useState(
    productsResponse.data?.recommendedProducts ?? []
  );
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const getProducts = (params: RecommendedProductsParams) => {
    fetchProducts({
      workspaceId: selectedPrincipal?.sellerId,
      params,
    });
  };

  const isLoading = useMemo(
    () => productsResponse.isLoading || productsResponse.isFetching,
    [productsResponse]
  );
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
    setSelectedProductIds([]);
    setStartRecord(productsResponse.data?.startRecord ?? 0);
    setEndRecord(productsResponse.data?.endRecord ?? 0);
    setTotalRecord(productsResponse.data?.totalRecords ?? 0);
   
    if (productsResponse.isSuccess) {
      setInputData(productsResponse.data?.recommendedProducts);
    }

    if (
      productsResponse.isUninitialized ||
      productsResponse.isError ||
      productsResponse.isLoading ||
      productsResponse.isFetching
    ) {
      setInputData([]);
    }
    
  }, [productsResponse]);

  return (
    <>
      <OrderGenerationForm
        pageNo={pageNo}
        pageSize={pageSize}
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
        // @ts-ignore
        columnConfig={columnConfig}
        data={inputData}
        setData={setInputData}
        selectedIds={selectedProductIds}
        setSelectedIds={setSelectedProductIds}
        isLoading={isLoading}
        isError={productsResponse.isError}
        isUninitialized={productsResponse.isUninitialized}
        onOpenDrawer={onOpenDrawer}
        error={productsResponse.error}
        selectedCfa={selectedCfa}
      />
    </>
  );
};
