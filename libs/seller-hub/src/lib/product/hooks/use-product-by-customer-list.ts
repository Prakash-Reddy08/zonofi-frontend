import { useEffect, useRef, useCallback, useMemo, useState } from 'react';
import {
  useAppSelector,
  getOrderDetails,
  getSearchKey,
  getSellerWorkspaceId,
  useEditOrderMutation,
  dispatch,
  updateProductLineItems,
  ErrorVariants,
  showToast,
  ProductVariant,
  CategoryTreeItem,
  ProductCardVariant,
  useGetProductsByCustomerMutation,
  getAppliedFilters,
  FilterRoute,
  ListFilterKey,
} from '@zonofi/zono-money-store';
import { OrderProductActionType, SortDirection } from '../../constants';
import { usePaginatedList } from '../../hooks';
import { debounce } from 'lodash';
import { useNavigate, useParams } from 'react-router-dom';
import { shallowEqual } from 'react-redux';

export const useProductByCustomerList = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const orderInfo = useAppSelector(getOrderDetails);
  const searchKey = useAppSelector(getSearchKey);
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const appliedFilters = useAppSelector(
    getAppliedFilters(FilterRoute.Product),
    shallowEqual
  );

  const [editRemoveOrderApi, editRemoveOrderResponse] = useEditOrderMutation();
  const [getProductsListApi, getProductsListApiResponse] =
    useGetProductsByCustomerMutation();
  const [categoryTree, setCategoryTree] = useState<CategoryTreeItem>();
  const [selectedCategories, setSelectedCategories] = useState<
    CategoryTreeItem[]
  >([]);
  const [showFilter, setShowFilter] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const fetchProductsRef = useRef<ReturnType<typeof debounce>>();
  const lastActionRef = useRef<
    'addProduct' | 'updateOrRemove' | 'replaceProduct' | null
  >(null);
  const totalRef = useRef<number | null>(null);
  const searchKeyRef = useRef(searchKey);

  useEffect(() => {
    return () => {
      dispatch(updateProductLineItems([]));
    };
  }, []);

  useEffect(() => {
    searchKeyRef.current = searchKey;
    totalRef.current = null;
  }, [searchKey]);

  // const schemeType = appliedFilters?.listFilter?.[ListFilterKey.Schemes] || [];

  const fetchProducts = (params: { pageNo: number; pageSize: number }) => {
    fetchProductsRef.current?.(params);
  };

  useEffect(() => {
    fetchProductsRef.current = debounce(
      (pageParams: { pageNo: number; pageSize: number }) => {
        getProductsListApi({
          workspaceId: sellerWorkspaceId,
          params: {
            customerId: orderInfo.customerId,
            ...pageParams,
          },
          body: {
            ...(searchKeyRef.current
              ? { searchKey: searchKeyRef.current }
              : {}),
            sortBy: appliedFilters?.sortOptions?.field ?? 'sortOrder',
            sortDirection:
              appliedFilters?.sortOptions?.direction ?? SortDirection.ASCENDING,
            customerId: orderInfo.customerId,
            includeCategoryTreeList: true,
            ...(searchKeyRef.current?.length === 0
              ? {
                  categoryCodes: selectedCategories?.map(
                    (i) => i?.categoryCode
                  ),
                }
              : {}),
            // schemeType,
          },
        });
      },
      300
    );
  }, [selectedCategories, sellerWorkspaceId, schemeType]);

  const memoizedProducts = useMemo(() => {
    return (
      getProductsListApiResponse?.data?.products?.flatMap(
        ({ productVariants }) => productVariants
      ) ?? []
    );
  }, [getProductsListApiResponse?.data?.products]);

  useEffect(() => {
    if (
      getProductsListApiResponse.data?.categoryTree &&
      getProductsListApiResponse.data?.categoryTree?.[0]?.children?.length > 0
    ) {
      setCategoryTree(getProductsListApiResponse.data?.categoryTree?.[0]);
    }
  }, [getProductsListApiResponse.data?.categoryTree]);

  const {
    data: productsData,
    pageNo,
    lastItemRef,
    resetAll,
    isPageLoading,
    onScroll,
  } = usePaginatedList<ProductVariant>({
    fetchDataApiCall: fetchProducts,
    apiResponseData: memoizedProducts,
    isLoading: getProductsListApiResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [searchKey, selectedCategories, appliedFilters],
    isError: getProductsListApiResponse.isError,
  });

  useEffect(() => {
    if (
      totalRef.current === null &&
      getProductsListApiResponse?.data &&
      getProductsListApiResponse?.data?.total > 0
    ) {
      totalRef.current = getProductsListApiResponse.data.total;
    }
  }, [getProductsListApiResponse?.data?.total]);

  const handleEditOrder = (
    productVariantId: number,
    quantity: number,
    operator?: 'add'
  ) => {
    editRemoveOrderApi({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: orderInfo?.customerId,
        orderId,
        lines: [
          {
            ...(operator && { operator }),
            productVariantId,
            quantity,
          },
        ],
      },
    });
  };

  const onAddProductPress = (product: ProductVariant) => {
    lastActionRef.current = 'addProduct';
    handleEditOrder(product.productVariantId, product.minOrderQty, 'add');
  };

  const onProductRemoveAndUpdate = (
    product: ProductVariant,
    type: OrderProductActionType
  ) => {
    lastActionRef.current = 'updateOrRemove';
    if (type === OrderProductActionType.REMOVE) {
      handleEditOrder(product.productVariantId, 0);
    } else {
      handleEditOrder(
        product.productVariantId,
        product.newQty as number,
        'add'
      );
    }
  };

  const onReplaceProductPress = (product: ProductVariant) => {
    const isOrderReplace =
      orderInfo.variantType === ProductCardVariant.ORDER_REPLACE;
    const isOrderMap = orderInfo.variantType === ProductCardVariant.ORDER_MAP;

    if (!isOrderMap && !isOrderReplace) return;

    const lineItem = {
      productVariantId: product.productVariantId,
      quantity: product.minOrderQty,
      poFileLineId: orderInfo.poFileLineId,
      ...(isOrderReplace && { orderLineId: orderInfo.orderLineId }),
    };

    lastActionRef.current = 'replaceProduct';
    editRemoveOrderApi({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: orderInfo.customerId,
        orderId,
        poFileId: orderInfo.poFileId,
        lines: [lineItem],
      },
    });
  };

  useEffect(() => {
    if (
      editRemoveOrderResponse.isSuccess &&
      editRemoveOrderResponse.data &&
      editRemoveOrderResponse.data.orderLines.length > 0
    ) {
      const updatedItems = editRemoveOrderResponse.data.orderLines.map(
        (line) => ({
          productVariantId: line.productVariantId as number,
          productMOQ: line.minOrderQty as number,
          quantity: line.quantity as number,
          ...(lastActionRef.current === 'replaceProduct' && {
            replaceProductVariantId: orderInfo?.productVariantId,
          }),
        })
      );

      dispatch(updateProductLineItems(updatedItems));

      if (lastActionRef.current === 'addProduct') {
        dispatch(
          showToast({
            message: '1 Product added successfully',
            type: ErrorVariants.SUCCESS,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
      }

      if (lastActionRef.current === 'replaceProduct') {
        navigate(-1);
      }

      lastActionRef.current = null;
    } else if (editRemoveOrderResponse.isError) {
      dispatch(
        showToast({
          message: 'Something went wrong!',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [editRemoveOrderResponse]);

  useEffect(() => {
    if (searchKeyRef.current?.length !== 0) {
      setSelectedCategories([]);
    }
  }, []);

  const onSearchCancel = () => {
    searchKeyRef.current = '';
  };

  return {
    productsData,
    total: totalRef.current ?? 0,
    pageNo,
    lastItemRef,
    isPageLoading,
    resetAll,
    onAddProductPress,
    onReplaceProductPress,
    onProductRemoveAndUpdate,
    categoryTree,
    setSelectedCategories,
    onSearchCancel,
    searchKey: searchKeyRef.current,
    onScroll,
    isLoading:
      pageNo === 1 &&
      (getProductsListApiResponse.isUninitialized ||
        getProductsListApiResponse.isLoading),
    setShowFilter,
    showFilter,
    setShowSearch,
    showSearch,
  };
};
