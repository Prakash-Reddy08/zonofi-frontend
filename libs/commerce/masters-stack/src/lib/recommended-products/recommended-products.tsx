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
  RecommendedProductsBody,
  useAppSelector,
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  useRecommendedProductsMutation,
  RecommendedProducts as Products,
  getSearchKey,
} from '@zonofi/seller-rtk-store';
import {
  ALL_ROUTES,
  CUSTOMER_COMMERCE_APP_ROUTES,
  DropDownOptions,
} from '@zonofi/shared';
import { cloneDeep } from 'lodash';
import { salesDaysList } from './constant';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
interface Props {
  onOpenDrawer: (id: number) => void;
  pageNo: number;
  pageSize: number;
  setStartRecord: Dispatch<SetStateAction<number>>;
  setEndRecord: Dispatch<SetStateAction<number>>;
  setTotalRecord: Dispatch<SetStateAction<number>>;
}

const sortProductsData = (
  sortBy: string,
  sortDirection: string,
  inputData: Products[],
  setInputData: Dispatch<SetStateAction<Products[]>>
) => {
  const compareFnc = (productA: Products, productB: Products) => {
    let valueA = 0,
      valueB = 0;
    if (sortBy === 'savings') {
      valueA = Number(productA?.adjustments?.[0]?.lineDiscount ?? 0);
      valueB = Number(productB?.adjustments?.[0]?.lineDiscount ?? 0);
    } else {
      valueA = Number(productA[sortBy as keyof Products] ?? 0);
      valueB = Number(productB[sortBy as keyof Products] ?? 0);
    }

    if (sortDirection === 'ASC') {
      return valueA - valueB;
    } else {
      return valueB - valueA;
    }
  };

  const sortedData = cloneDeep(inputData);
  if (sortBy) {
    sortedData.sort(compareFnc);
    setInputData(sortedData);
  }
};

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
  const [fetchProducts, productsResponse] = useRecommendedProductsMutation();
  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const [inputData, setInputData] = useState(
    productsResponse.data?.recommendedProducts ?? []
  );
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [sortBy, setSortBy] = useState<string>('');
  const [sortDirection, setSortDirection] = useState<string>('ASC');
  const [isProductsReset, setIsProductReset] = useState(false);
  // order generation form related variables
  const [selectedSalesDay, setSelectedSalesDay] = useState<
    DropDownOptions | undefined
  >(salesDaysList[2]);
  const [qtyMultiplier, setQtyMultiplier] = useState<string>('1.5');
  const [selectedCfa, setSelectedCfa] = useState<DropDownOptions | undefined>();
  const [selectedDivision, setSelectedDivision] = useState<
    DropDownOptions | undefined
  >();
  const searchTerm = useAppSelector(getSearchKey);

  const getProducts = (body: RecommendedProductsBody) => {
    fetchProducts({
      workspaceId: selectedPrincipal?.sellerId,
      body,
    });
  };

  const doResetProducts = () => {
    setSelectedProductIds([]);
    setInputData([]);
    setIsProductReset(true);
  };

  const isLoading = useMemo(
    () => productsResponse.isLoading,
    [productsResponse]
  );

  const selectedProducts = useMemo(() => {
    const products: Products[] = [];

    selectedProductIds.forEach((id) => {
      const currProduct = inputData.find(
        (product) => product.productVariantId === id
      );
      if (currProduct) {
        products.push(currProduct);
      }
    });

    return products;
  }, [selectedProductIds, inputData]);

  const summaryData = useMemo(
    () => ({
      totalSKUCount: selectedProducts?.length ?? 0,
      totalFreeItems:
        selectedProducts?.reduce(
          (freeItemsCount, product) =>
            freeItemsCount + Number(product?.adjustments?.[0]?.freeQty ?? 0),
          0
        ) ?? 0,
      totalOrderValue:
        selectedProducts?.reduce(
          (orderValue, product) =>
            orderValue +
            Number(product?.unitPrice ?? 0) *
              Number(product?.recommendedQty ?? 0),
          0
        ) ?? 0,
      totalDiscount:
        selectedProducts?.reduce(
          (discount, product) =>
            discount + Number(product?.adjustments?.[0]?.lineDiscount ?? 0),
          0
        ) / 100 ?? 0,
      totalTax:
        selectedProducts?.reduce(
          (tax, product) => tax + Number(product.taxApplied),
          0
        ) ?? 0,
    }),
    [selectedProducts]
  );

  // side- effects
  useEffect(() => {
    setStartRecord(productsResponse.data?.startRecord ?? 0);
    setEndRecord(productsResponse.data?.endRecord ?? 0);
    setTotalRecord(productsResponse.data?.totalRecords ?? 0);

    if (productsResponse.isSuccess) {
      setInputData(productsResponse.data?.recommendedProducts);
      setSelectedProductIds(
        productsResponse.data?.recommendedProducts?.map(
          (product) => product.productVariantId
        ) ?? []
      );
    }

    if (
      productsResponse.isUninitialized ||
      productsResponse.isError ||
      productsResponse.isLoading
    ) {
      setInputData([]);
    }
    setIsProductReset(false);
  }, [productsResponse]);

  useEffect(() => {
    sortProductsData(sortBy, sortDirection, inputData, setInputData);
  }, [sortBy, sortDirection]);

  const isUserPermitted = useGetIsUserPermitted(
    CUSTOMER_COMMERCE_APP_ROUTES['MANUAL_ORDER'].permissions
  );

  useEffect(() => {
    if (
      searchTerm &&
      searchTerm?.length > 1 &&
      productsResponse.data?.recommendedProducts?.length !== 0
    ) {
      setInputData(
        productsResponse.data?.recommendedProducts?.filter(
          (item) =>
            item?.skuCode?.toLowerCase()?.includes(searchTerm) ||
            item?.productTitle?.toLowerCase()?.includes(searchTerm)
        ) ?? []
      );
    } else if (searchTerm?.length === 0) {
      setInputData(productsResponse.data?.recommendedProducts ?? []);
    }
  }, [searchTerm]);

  return (
    <>
      <OrderGenerationForm
        pageNo={pageNo}
        pageSize={pageSize}
        getProducts={getProducts}
        selectedSalesDay={selectedSalesDay}
        qtyMultiplier={qtyMultiplier}
        selectedCfa={selectedCfa}
        selectedDivision={selectedDivision}
        setSelectedSalesDay={setSelectedSalesDay}
        setQtyMultiplier={setQtyMultiplier}
        setSelectedCfa={setSelectedCfa}
        setSelectedDivision={setSelectedDivision}
      />
      <CartSummary
        summary={summaryData}
        isRecommended={true}
        selectedProducts={selectedProducts}
        resetDataHandler={doResetProducts}
        isUserPermitted={isUserPermitted}
      />
      <RecommendedProductsList
        // @ts-ignore
        columnConfig={columnConfig}
        data={inputData}
        setSortBy={setSortBy}
        sortDirection={sortDirection}
        setSortDirection={setSortDirection}
        setData={setInputData}
        setSelectedIds={setSelectedProductIds}
        selectedIds={selectedProductIds}
        isLoading={isLoading}
        isError={productsResponse.isError}
        isUninitialized={productsResponse.isUninitialized}
        isProductsReset={isProductsReset}
        onOpenDrawer={onOpenDrawer}
        error={productsResponse.error}
        selectedCfa={selectedCfa}
      />
    </>
  );
};
