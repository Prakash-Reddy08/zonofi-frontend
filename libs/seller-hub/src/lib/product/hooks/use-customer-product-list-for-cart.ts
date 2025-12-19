import { useEffect, useRef, useCallback, useMemo, useState } from 'react';
import {
  useAppSelector,
  getExtraDetails,
  getSearchKey,
  getWorkspaceId,
  dispatch,
  updateProductLineItems,
  ErrorVariants,
  showToast,
  ProductVariant,
  CategoryTreeItem,
  useGetProductsByCustomerMutation,
  getAppliedFilters,
  FilterRoute,
  updateSearchKey,
  ActiveOrderLine,
  addItemToCart,
  removeItemFromCart,
  updateItemInCart,
  getCurrentCustomer,
  OfflineTaskType,
  CustomerCart,
} from '@zonofi/zono-money-store';
import { OrderProductActionType, SortDirection } from '../../constants';
import { FilterConfig, useLoadAllApiData } from '../../hooks';
import { isEmpty, isNil } from 'lodash';
import { useParams } from 'react-router-dom';
import { shallowEqual } from 'react-redux';
import {
  ChipDataItem,
  ChipFilterSection,
  PriceUpdatedProduct,
  ProductPriceUpdateMap,
} from '../../types';
import { triggerTask } from '../../queue/offline';
import { useNetworkContext } from '../../network';

export const useCustomerProductListForCart = () => {
  const { customerId } = useParams();
  const orderInfo = useAppSelector(getExtraDetails);
  const searchKey = useAppSelector(getSearchKey);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(
    getAppliedFilters(FilterRoute.Product),
    shallowEqual
  );
  const [getProductsListApi, getProductsListApiResponse] =
    useGetProductsByCustomerMutation();
  const currentCustomer = useAppSelector(getCurrentCustomer);
  const { networkStatus: isOnline } = useNetworkContext();

  const [selectedCategories, setSelectedCategories] = useState<
    CategoryTreeItem[]
  >([]);
  const [updatedProducts, setUpdatedProducts] = useState<ProductPriceUpdateMap>(
    {}
  );
  const [showFilter, setShowFilter] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [successState, setSuccessState] = useState(false);
  const [selectedSegment, setSelectedSegment] = useState('');

  const prevCategoryTreeRef = useRef<CategoryTreeItem | undefined>();
  const lastActionRef = useRef<
    'addProduct' | 'updateOrRemove' | 'replaceProduct' | 'addToCart' | null
  >(null);
  const totalRef = useRef<number | null>(null);
  const initialLoadRef = useRef<boolean>(true);

  const onSearchCancel = () => {
    dispatch(updateSearchKey(''));
  };

  const searchConfig = useMemo(
    () => ({
      enabled: showSearch,
      placeholderText: 'Search for Products',
      onSearchAction: () => {
        setShowSearch(false);
      },
    }),
    [showSearch]
  );

  useEffect(() => {
    return () => {
      dispatch(updateProductLineItems([]));
    };
  }, []);

  const showProductAddedToCardToast = () => {
    if (lastActionRef.current === 'addToCart') {
      dispatch(
        showToast({
          message: 'Product added to cart successfully',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    }
    if (lastActionRef.current === 'updateOrRemove') {
      dispatch(
        showToast({
          message: 'Product updated successfully',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    }
    lastActionRef.current = null;
  };

  const categoryTree = useMemo(() => {
    const rootCategory = getProductsListApiResponse?.data?.categoryTree?.find(
      (category) => category?.categoryCode === '__root_category__'
    );
    if (!rootCategory || !isEmpty(selectedCategories))
      return prevCategoryTreeRef?.current;

    const hasSingleChildWithChildren =
      rootCategory &&
      rootCategory.children?.length === 1 &&
      rootCategory.children[0]?.children?.length &&
      rootCategory.children[0]?.children?.length > 0;

    const hasMultipleChildren =
      rootCategory?.children?.length && rootCategory?.children?.length > 1;

    if (hasSingleChildWithChildren || hasMultipleChildren) {
      const newValue = rootCategory;
      prevCategoryTreeRef.current = newValue;
      return newValue;
    }

    return prevCategoryTreeRef.current;
  }, [getProductsListApiResponse?.data?.categoryTree, selectedCategories]);

  // const schemeType = appliedFilters?.listFilter?.[ListFilterKey.Schemes] || [];

  const fetchProducts = useCallback(
    (pageParams: { pageNo: number; maxPageSize: number }) => {
      if (pageParams.pageNo === 1 && !initialLoadRef.current) {
        return;
      }

      getProductsListApi({
        workspaceId: sellerWorkspaceId,
        params: {
          customerId: customerId,
          pageNo: pageParams.pageNo,
          pageSize: pageParams.maxPageSize,
        },
        body: {
          sortBy: 'sortOrder',
          sortDirection: SortDirection.ASCENDING,
          customerId: customerId,
          includeCategoryTreeList: true,
        },
      });

      if (pageParams.pageNo === 1) {
        initialLoadRef.current = false;
      }
    },
    [selectedCategories, appliedFilters?.sortOptions, selectedSegment]
  );

  const memoizedProducts = useMemo(() => {
    return (
      getProductsListApiResponse?.data?.products?.flatMap(
        ({ productVariants }) => productVariants
      ) ?? []
    );
  }, [getProductsListApiResponse?.data?.products]);

  const categoryCodes = useMemo(
    () => selectedCategories?.map((i) => i?.categoryCode).filter(Boolean),
    [selectedCategories]
  );

  const filterParams: FilterConfig<ProductVariant>[] = useMemo(
    () => [
      {
        type: 'array-object',
        field: 'segments',
        matchOn: 'segmentId',
        values:
          isNil(selectedSegment) || isEmpty(selectedSegment)
            ? []
            : [selectedSegment],
      },
      {
        type: 'array-object',
        field: 'categories',
        matchOn: 'categoryCode',
        values: categoryCodes,
      },
    ],
    [selectedSegment, categoryCodes]
  );

  const {
    data: productsData,
    resetAll,
    isPageLoading,
  } = useLoadAllApiData<ProductVariant>({
    fetchDataApiCall: fetchProducts,
    apiResponseData: memoizedProducts,
    isLoading: getProductsListApiResponse.isLoading,
    uniqueKey: 'id',
    maxPageSize: 200,
    dependencies: [appliedFilters],
    isError: getProductsListApiResponse.isError,
    paginationMeta: {
      startRecord: getProductsListApiResponse?.data?.startRecord || 0,
      endRecord: getProductsListApiResponse?.data?.endRecord || 0,
      totalCount: getProductsListApiResponse?.data?.total || 0,
    },
    searchText: searchKey,
    searchPaths: ['name'],
    filters: filterParams,
  });

  const onAddProductToCart = (product: ProductVariant) => {
    lastActionRef.current = 'addToCart';
    const orderLineForCart: ActiveOrderLine = {
      sku: product?.sku,
      skuName: product?.name,
      divisionId: product?.division?.[0]?.divisionId,
      description: product?.shortDescription,
      unitPrice: product?.price?.toString(),
      productVariantId: product?.productVariantId,
      quantity: product?.minOrderQty ?? 1,
      linePrice: product?.price?.toString(),
      minOrderQty: product?.minOrderQty || 1,
    };

    const itemToAddInCart = {
      customerId: customerId!,
      line: orderLineForCart,
      customerName: orderInfo.customerName || '',
      companyName: orderInfo.companyName || '',
    };
    console.log('itemToAddInCart: ', itemToAddInCart);
    dispatch(addItemToCart(itemToAddInCart));

    showProductAddedToCardToast();
  };

  const onProductRemoveAndUpdate = (
    product: ProductVariant,
    type: OrderProductActionType
  ) => {
    const line = {
      sku: product?.sku,
      skuName: product?.name,
      divisionId: product?.division?.[0]?.divisionId,
      description: product?.shortDescription,
      unitPrice: product?.price?.toString(),
      productVariantId: product?.productVariantId,
      quantity: product?.newQty ?? product?.quantity,
      linePrice: product?.price?.toString(),
      minOrderQty: product?.minOrderQty || 1,
    };
    lastActionRef.current = 'updateOrRemove';
    const payload: CustomerCart = {
      lines: [line],
      doCheckout: !isOnline,
      customerName: currentCustomer?.customerName ?? '',
      companyName: currentCustomer?.customerName ?? '',
    };

    triggerTask(isOnline, {
      type: OfflineTaskType.PLACE_ORDER,
      customer: currentCustomer,
      payload,
      updater: (prev) => {
        if (!prev) return payload;

        const lineMap = new Map<number, (typeof payload.lines)[number]>();

        for (const line of prev.lines) {
          lineMap.set(line.productVariantId, line);
        }

        for (const line of payload.lines) {
          if (line.quantity === 0) {
            lineMap.delete(line.productVariantId);
          } else {
            lineMap.set(line.productVariantId, line);
          }
        }

        return {
          ...prev,
          ...payload,
          lines: Array.from(lineMap.values()),
        };
      },
      onSuccess: () => {
        if (type === OrderProductActionType.REMOVE) {
          dispatch(
            removeItemFromCart({
              customerId: customerId!,
              line: line,
            })
          );
        } else if (type === OrderProductActionType.EDIT) {
          dispatch(updateItemInCart({ customerId: customerId!, line: line }));
        }
      },
    });
  };

  const onReplaceProductPress = (product: ProductVariant) => {};

  useEffect(() => {
    initialLoadRef.current = true;
  }, [selectedCategories, appliedFilters?.sortOptions, selectedSegment]);

  const onUpdatePrice = (item: PriceUpdatedProduct) => {
    const { price, pvId, ptr } = item;
    const id = String(pvId);
    if (!updatedProducts[id]) {
      setUpdatedProducts((prev) => ({ ...prev, [id]: item }));
    } else {
      setUpdatedProducts((prev) => ({
        ...prev,
        [id]: { ...prev[id], price: Number(price), ptr: Number(ptr) },
      }));
    }
  };

  const onSaveCustomerPrices = (customerId: string) => {};

  const segmentFilters: ChipFilterSection[] = useMemo(() => {
    const filters: ChipDataItem[] = (
      getProductsListApiResponse.data?.segmentsSummary || []
    )?.map(({ segmentId, segmentName }) => ({
      id: segmentId,
      selected: selectedSegment === segmentId,
      value: segmentName,
    }));
    return [
      {
        items: [
          { id: '', selected: selectedSegment === '', value: 'All' },
          ...filters,
        ],
        onItemPress: ({ id }) => setSelectedSegment(id),
      },
    ];
  }, [getProductsListApiResponse.data?.segmentsSummary, selectedSegment]);

  return {
    productsData,
    total: totalRef.current ?? 0,
    isPageLoading,
    resetAll,
    onReplaceProductPress,
    onProductRemoveAndUpdate,
    categoryTree,
    setSelectedCategories,
    onSearchCancel,
    searchKey,
    isLoading:
      (getProductsListApiResponse.isUninitialized ||
        getProductsListApiResponse.isLoading) &&
      productsData?.length === 0,
    setShowFilter,
    showFilter,
    setShowSearch,
    showSearch,
    onUpdatePrice,
    updatedProducts,
    onSaveCustomerPrices,
    successState,
    setSuccessState,
    segmentFilters,
    setSelectedSegment,
    onAddProductToCart,
    searchConfig,
  };
};
