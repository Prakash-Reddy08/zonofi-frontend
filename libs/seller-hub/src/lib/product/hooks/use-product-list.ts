import {
  CategoryTreeItem,
  dispatch,
  ErrorVariants,
  getSearchKey,
  getSellerWorkspaceId,
  ProductVariant,
  showToast,
  useAppSelector,
  useBulkUpdateProductsMutation,
  useCreateUpdateProductMutation,
  useGetProductsMutation,
} from '@zonofi/zono-money-store';
import { debounce, isNil } from 'lodash';
import { useEffect, useMemo, useRef, useState } from 'react';
import { SortDirection } from '../../constants';
import { usePaginatedList } from '../../hooks';
import { PriceUpdatedProduct, ProductPriceUpdateMap } from '../../types';

export const useProductList = () => {
  const searchKey = useAppSelector(getSearchKey);
  const [getProductsList, productsResponse] = useGetProductsMutation();
  const [updateProduct, updateProductResponse] =
    useCreateUpdateProductMutation();
  const [buldUpdateProduct, bulkUpdateProductResponse] =
    useBulkUpdateProductsMutation();
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  // const [categoryTree, setCategoryTree] = useState<CategoryTreeItem>();
  const [successState, setSuccessState] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<
    CategoryTreeItem[]
  >([]);
  const prevCategoryTreeRef = useRef<CategoryTreeType | undefined>();
  const searchKeyRef = useRef(searchKey);
  const totalRef = useRef<number | null>(null);
  const fetchProductsRef = useRef<ReturnType<typeof debounce>>();
  const [updatedProducts, setUpdatedProducts] = useState<ProductPriceUpdateMap>(
    {}
  );

  useEffect(() => {
    fetchProductsRef.current = debounce(
      (pageParams: { pageNo: number; pageSize: number }) => {
        getProductsList({
          workspaceId: sellerWorkspaceId,
          params: pageParams,
          body: {
            ...(searchKeyRef.current
              ? { searchKey: searchKeyRef.current }
              : {}),
            sortBy: 'sortOrder',
            sortDirection: SortDirection.ASCENDING,
            includeCategoryTreeList: true,
            ...(searchKeyRef.current?.length === 0
              ? {
                  categoryCodes: selectedCategories?.map(
                    (i) => i?.categoryCode
                  ),
                }
              : {}),
            statusFilter: 'ACTIVE',
          },
        });
      },
      500
    );
  }, [selectedCategories, sellerWorkspaceId]);

  // Use it like this:
  const fetchProducts = (params: { pageNo: number; pageSize: number }) => {
    fetchProductsRef.current?.(params);
  };

  useEffect(() => {
    searchKeyRef.current = searchKey;
    totalRef.current = null;
  }, [searchKey]);

  const memoizedProducts = useMemo(() => {
    return (
      productsResponse?.data?.products?.flatMap(({ productVariants, id }) =>
        productVariants.map((x) => ({ ...x, parentProductId: id }))
      ) ?? []
    );
  }, [productsResponse?.data?.products]);

  const categoryTree = useMemo(() => {
    if (!productsResponse.data?.categoryTree?.[0])
      return prevCategoryTreeRef?.current;

    const rootCategory = productsResponse.data.categoryTree[0];

    const hasSingleChildWithChildren =
      rootCategory.children?.length === 1 &&
      rootCategory.children[0]?.children?.length > 0;

    const hasMultipleChildren = rootCategory.children?.length > 1;

    if (hasSingleChildWithChildren || hasMultipleChildren) {
      const newValue = rootCategory;
      prevCategoryTreeRef.current = newValue;
      return newValue;
    }

    return prevCategoryTreeRef.current;
  }, [productsResponse.data?.categoryTree]);

  // useEffect(() => {
  //   if (
  //     productsResponse.data?.categoryTree &&
  //     productsResponse.data?.categoryTree?.[0]?.children?.length > 0
  //   ) {
  //     if (
  //       productsResponse?.data?.categoryTree?.[0]?.children.length === 1 &&
  //       productsResponse?.data?.categoryTree?.[0]?.children?.[0]?.children
  //         .length > 0
  //     ) {
  //       console.log('setting sub category tree');
  //       setCategoryTree(productsResponse?.data?.categoryTree?.[0]);
  //     } else if (
  //       productsResponse?.data?.categoryTree?.[0]?.children.length > 1
  //     ) {
  //       setCategoryTree(productsResponse?.data?.categoryTree?.[0]);
  //     } else {
  //       setCategoryTree((prev) => prev);
  //     }
  //   }
  // }, [productsResponse.data?.categoryTree]);

  useEffect(() => {
    if (
      totalRef.current === null &&
      productsResponse?.data &&
      productsResponse?.data?.total > 0
    ) {
      totalRef.current = productsResponse.data.total;
    }
  }, [productsResponse?.data?.total]);

  useEffect(() => {
    console.log('selectedCategories', selectedCategories);
  }, [selectedCategories]);

  const {
    data: productsData,
    pageNo,
    lastItemRef,
    onScroll,
    resetAll,
    isPageLoading,
  } = usePaginatedList<ProductVariant>({
    fetchDataApiCall: fetchProducts,
    apiResponseData: memoizedProducts,
    isLoading: productsResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [searchKey, selectedCategories],
    isError: productsResponse.isError,
  });

  useEffect(() => {
    if (searchKeyRef.current?.length !== 0) {
      setSelectedCategories([]);
    }
  }, []);

  const onSearchCancel = () => {
    searchKeyRef.current = '';
  };

  const toggleProductAvaiablity = async (product: ProductVariant) => {
    const { parentProductId, id, stock } = product;
    const updatedStock = !isNil(stock) && stock > 0 ? 0 : 1;
    const response = await updateProduct({
      workspaceId: sellerWorkspaceId,
      id: parentProductId,
      productVariants: [
        {
          id,
          stockOnHand: updatedStock,
          price: product.price,
        },
      ],
    }).unwrap();
    const isSuccess = response.message === 'success';
    if (isSuccess) {
      const index = productsData.findIndex((x) => x.id === id);
      productsData[index].stock = updatedStock;
    }
    return isSuccess;
  };

  const onSavePrices = () => {
    const productsToUpdate = Object.values(updatedProducts);
    const products = productsToUpdate.map(({ price, productId, pvId }) => ({
      id: productId,
      productVariants: [
        {
          id: pvId,
          price: price,
        },
      ],
    }));
    buldUpdateProduct({ sellerWorkspaceId, items: products });
  };

  const onUpdatePrice = (item: PriceUpdatedProduct) => {
    const { price, pvId } = item;
    const id = String(pvId);
    if (!updatedProducts[id]) {
      setUpdatedProducts((prev) => ({ ...prev, [id]: item }));
    } else {
      setUpdatedProducts((prev) => ({
        ...prev,
        [id]: { ...prev[id], price },
      }));
    }
  };

  useEffect(() => {
    if (bulkUpdateProductResponse.isSuccess && bulkUpdateProductResponse.data) {
      setSuccessState(true);
      setUpdatedProducts({});
    } else if (bulkUpdateProductResponse.isError) {
      dispatch(
        showToast({
          message: 'Error updating prices',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Danger',
        })
      );
    }
  }, [bulkUpdateProductResponse]);

  return {
    productsData,
    total: totalRef.current ?? 0,
    pageNo,
    lastItemRef,
    onScroll,
    isPageLoading,
    resetAll,
    categoryTree,
    setSelectedCategories,
    onSearchCancel,
    searchKey: searchKeyRef.current,
    toggleProductAvaiablity,
    onSavePrices,
    onUpdatePrice,
    updatedProducts,
    updateLoading: updateProductResponse.isLoading,
    successState,
    setSuccessState,
    isLoading:
      pageNo === 1 &&
      (productsResponse?.isUninitialized || productsResponse?.isLoading),
  };
};
