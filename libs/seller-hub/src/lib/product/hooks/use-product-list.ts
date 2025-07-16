import {
  CategoryTreeItem,
  dispatch,
  ErrorVariants,
  FilterRoute,
  getAppliedFilters,
  getSearchKey,
  getSellerWorkspaceId,
  ListFilterKey,
  ProductVariant,
  showToast,
  updateSelectedProducts,
  useAppSelector,
  useBulkUpdateProductsMutation,
  useCreateUpdateProductMutation,
  useGetProductsMutation,
} from '@zonofi/zono-money-store';
import { debounce, isEmpty, isNil } from 'lodash';
import { useEffect, useMemo, useRef, useState } from 'react';
import { SELLER_WEBAPP_SHARE_ROUTES, SortDirection } from '../../constants';
import { usePaginatedList } from '../../hooks';
import { PriceUpdatedProduct, ProductPriceUpdateMap } from '../../types';
import { shallowEqual } from 'react-redux';
import { useLocation } from 'react-router-dom';

export const useProductList = () => {
  const location = useLocation();
  const path = location.pathname;

  console.log('path : ', path);

  const searchKey = useAppSelector(getSearchKey);
  const [getProductsList, productsResponse] = useGetProductsMutation();
  const [updateProduct, updateProductResponse] =
    useCreateUpdateProductMutation();
  const [buldUpdateProduct, bulkUpdateProductResponse] =
    useBulkUpdateProductsMutation();
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const appliedFilters = useAppSelector(
    getAppliedFilters(FilterRoute.Product),
    shallowEqual
  );

  const [sharing, setSharing] = useState<boolean>(
    path === SELLER_WEBAPP_SHARE_ROUTES.SHARE_AVAILABILTY ? true : false
  );
  const [successState, setSuccessState] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<
    CategoryTreeItem[]
  >([]);
  const prevCategoryTreeRef = useRef<CategoryTreeItem | undefined>();
  const searchKeyRef = useRef(searchKey);
  const totalRef = useRef<number | null>(null);
  const fetchProductsRef = useRef<ReturnType<typeof debounce>>();
  const [updatedProducts, setUpdatedProducts] = useState<ProductPriceUpdateMap>(
    {}
  );
  const [showFilter, setShowFilter] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const [selectedProducts, setSelectedProducts] = useState<Set<number>>(
    new Set()
  );
  const fetchProducts = (params: { pageNo: number; pageSize: number }) => {
    fetchProductsRef.current?.(params);
  };

  const categoryTree = useMemo(() => {
    if (
      !productsResponse.data?.categoryTree?.[0] ||
      !isEmpty(selectedCategories)
    )
      return prevCategoryTreeRef?.current;

    const rootCategory = productsResponse?.data?.categoryTree?.[0];

    const hasSingleChildWithChildren =
      rootCategory.children?.length === 1 &&
      rootCategory.children[0]?.children?.length > 0;

    const hasMultipleChildren = rootCategory?.children?.length > 1;

    if (hasSingleChildWithChildren || hasMultipleChildren) {
      const newValue = rootCategory;
      prevCategoryTreeRef.current = newValue;
      return newValue;
    }

    return prevCategoryTreeRef.current;
  }, [productsResponse?.data?.categoryTree, selectedCategories]);

  const memoizedProducts = useMemo(() => {
    return (
      productsResponse?.data?.products?.flatMap(({ productVariants, id }) =>
        productVariants.map((x) => ({ ...x, parentProductId: id }))
      ) ?? []
    );
  }, [productsResponse?.data?.products]);

  const schemeType = appliedFilters?.listFilter?.[ListFilterKey.Schemes] || [];

  const onSelectProduct = (productId: number) => {
    setSelectedProducts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });
  };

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
            sortBy: appliedFilters?.sortOptions?.field ?? 'sortOrder',
            sortDirection:
              appliedFilters?.sortOptions?.direction ?? SortDirection.ASCENDING,
            includeFacets: true,
            includeCategoryTreeList: true,
            ...(searchKeyRef.current?.length === 0
              ? {
                  categoryCodes: selectedCategories?.map(
                    (i) => i?.categoryCode
                  ),
                }
              : {}),
            statusFilter: 'ACTIVE',
            schemeType,
          },
        });
      },
      300
    );
  }, [selectedCategories, sellerWorkspaceId, schemeType]);

  useEffect(() => {
    searchKeyRef.current = searchKey;
    totalRef.current = null;
  }, [searchKey]);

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
    dependencies: [searchKey, selectedCategories, appliedFilters],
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
    const selectedProductVariantIds = products?.map(
      (product) => product?.productVariants?.[0]?.id
    );
    const selectedProducts = productsData
      ?.filter((product) => selectedProductVariantIds?.includes(product?.id))
      ?.map((x) => {
        return {
          ...x,
          price:
            products?.find(
              (product) =>
                product?.productVariants?.[0]?.id === x?.productVariantId
            )?.productVariants?.[0]?.price || x?.price,
        };
      });
    console.log('selected products with updated price : ', selectedProducts);
    dispatch(updateSelectedProducts(selectedProducts));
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

  useEffect(() => {
    dispatch(updateSelectedProducts([]));
  }, []);

  useEffect(() => {
    console.log('category tree : ', categoryTree);
  }, [categoryTree]);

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
    setShowFilter,
    showFilter,
    setShowSearch,
    showSearch,
    selectedProducts,
    onSelectProduct: onSelectProduct,
    setSelectedProducts,
    sharing,
    setSharing,
  };
};
