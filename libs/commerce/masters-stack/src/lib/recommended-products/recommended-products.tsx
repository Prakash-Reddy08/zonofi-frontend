import React, {
  useState,
  useRef,
  useMemo,
  useEffect,
  useCallback,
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
  useUpdateRecommendedProductMutation,
} from '@zonofi/seller-rtk-store';
import { RecommendedProductDetailsDrawer } from './recommended-product-details-drawer';
import { DropDownOptions } from '@zonofi/shared';
interface Props {
  getProducts: (params: RecommendedProductsParams) => void;
  productsData: Products[];
  isProductsLoading: boolean;
  isProductsError: boolean;
  productsError: any;
}

export interface IProductsWithQnty {
  [key: number]: number;
}
export const RecommendedProducts = ({
  getProducts,
  productsData,
  isProductsLoading,
  isProductsError,
  productsError,
}: Props) => {
  const columnConfig = useAppSelector(
    getConfigByTableKey('recommendedProducts')
  );
  const [updateRecProduct, updatedRecProductRes] =
    useUpdateRecommendedProductMutation();

  const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  const productsWithQty = useRef<IProductsWithQnty>(
    []?.reduce(
      (acc: IProductsWithQnty, product: Products) => ({
        ...acc,
        [product.productVariantId]: product.recommendedQty,
      }),
      {}
    )
  );
  const [selectedCfa, setSelectedCfa] = useState<DropDownOptions | undefined>();

  const [inputData, setInputData] = useState(productsData);
  const isInputLoading = useMemo(() => isProductsLoading, [isProductsLoading]);
  const isInputError = useMemo(() => isProductsError, [isProductsError]);

  const updateRecommendedQnty = (
    productVariantId: number,
    quantity: number
  ) => {
    productsWithQty.current[productVariantId] = quantity;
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
  useEffect(() => {
    if (productsData) {
      productsWithQty.current =
        productsData?.reduce(
          (acc: IProductsWithQnty, product: Products) => ({
            ...acc,
            [product.productVariantId]: product.recommendedQty,
          }),
          {}
        ) ?? {};
    }
  }, [productsData]);

  useEffect(() => {
    setInputData(productsData);
  }, [productsData]);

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
      <OrderGenerationForm
        getProducts={getProducts}
        selectedCfa={selectedCfa}
        setSelectedCfa={setSelectedCfa}
      />
      <CartSummary
        summary={summaryData}
        isRecommended={true}
        selectedProducts={selectedProduct}
      />
      <RecommendedProductsList
        columnConfig={columnConfig}
        data={inputData ?? []}
        selectedIds={selectedProductIds}
        setSelectedIds={setSelectedProductIds}
        isLoading={isInputLoading}
        isError={isInputError}
        onOpenDrawer={onOpenDrawer}
        updateRecommendedQnty={updateRecommendedQnty}
        error={productsError}
        updateProduct={updateRecProduct}
        selectedCfa={selectedCfa}
      />
      <RecommendedProductDetailsDrawer
        open={isOpen}
        closeDrawer={onCloseDrawer}
        selectedId={productDetailId}
      />
    </>
  );
};
