import {
  useLazyGetTurnoverInvoicesDetailsQuery,
  useUpdateTurnoverInvoiceMutation,
} from '@zonofi/graph-ql-store';
import {
  dispatch,
  getActionToastData,
  getAppliedFilters,
  getSearchKey,
  getSelectedFilterIds,
  getUserData,
  getWorkspaceId,
  ListInputItemOptions,
  MultiToastType,
  Product,
  StringInputItemOptions,
  store,
  updateActionToastData,
  updateSearchActive,
  updateSearchActiveScreen,
  updateSearchKey,
  useAppSelector,
  useGetProductsListMutation,
  useRemapCustomerProductMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

interface useProductRemapDrawerProps {
  invoiceId: string;
  invoiceLineId: string;
  customerId: string;
  onClose: () => void;
  onSuccess: () => void;
  drawerOpen: boolean;
  invoiceProductName?: string;
}

export const useProductRemapDrawer = ({
  invoiceId,
  invoiceLineId,
  customerId,
  onClose,
  onSuccess,
  drawerOpen,
  invoiceProductName = '',
}: useProductRemapDrawerProps) => {
  const actionToastData = useAppSelector(getActionToastData);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKeyFromStore = useAppSelector(getSearchKey);
  const [localSearchKey, setLocalSearchKey] = useState('');
  const appliedFilters = useAppSelector(getAppliedFilters);
  const PAGE_SIZE = 40;
  const [pageNo, setPageNo] = useState<number>(1);
  const [accumulatedProducts, setAccumulatedProducts] = useState<Product[]>([]);
  const [totalRecords, setTotalRecords] = useState<number>(0);
  const [filterTrigger, setFilterTrigger] = useState(0);
  const [searchTrigger, setSearchTrigger] = useState(0);
  const [defaultSearchCleared, setDefaultSearchCleared] = useState(false);
  const lastAppliedSigRef = useRef<string>('');

  const [getProductsReq, getProductsRes] = useGetProductsListMutation();
  const [remapProductReq] = useRemapCustomerProductMutation();
  const [getInvoiceLineDetailsReq] = useLazyGetTurnoverInvoicesDetailsQuery();
  const [updateInvoiceStatusReq] = useUpdateTurnoverInvoiceMutation();

  const onSearchEnter = useCallback(() => {
    // Read current value from store to avoid stale closure (e.g. when defaultValue was set but callback had old searchKeyFromStore)
    const currentSearchKey = (getSearchKey(store.getState()) ?? '').trim();
    setLocalSearchKey(currentSearchKey);
    setPageNo(1);
    setAccumulatedProducts([]);
    setSearchTrigger((t) => t + 1); // Force fetch effect to run even when search key unchanged
  }, []);

  const onCancelSearch = useCallback(() => {
    dispatch(updateSearchKey(''));
    setDefaultSearchCleared(true);
    setLocalSearchKey('');
    setPageNo(1);
    setAccumulatedProducts([]);
    // Triggers fetch effect with empty searchKey so API is called with searchKey empty
  }, []);

  const loadMore = useCallback(() => {
    setPageNo((prev) => prev + 1);
  }, []);

  const remapProduct = useCallback(
    async (product: Product) => {
      try {
        // First, get the current invoice line details to extract original product info
        const invoiceLineQuery = {
          turnoverinvoice_line_by_pk: {
            __args: {
              id: invoiceLineId,
            },
            id: true,
            product_name: true,
            sku_code: true,
            product_variant_id: true,
          },
        };

        const invoiceLineResponse = await getInvoiceLineDetailsReq({
          sellerWorkspaceId: workspaceId,
          query: invoiceLineQuery,
        }).unwrap();

        const currentLine = (invoiceLineResponse as any)
          ?.turnoverinvoice_line_by_pk;

        if (!currentLine) {
          dispatch(
            updateActionToastData({
              visibility: true,
              title: 'Mapping Error',
              description: 'Unable to find invoice line details.',
              type: MultiToastType.ERROR,
            })
          );
          return;
        }

        // Selected product variant ID (user's choice); API expects this, not the line's existing variant ID
        const selectedVariantId =
          product.productVariants?.[0]?.productVariantId ??
          product.productVariants?.[0]?.id;

        // Call the new remap API
        await remapProductReq({
          sellerWorkspaceId: workspaceId,
          invoiceId: invoiceId,
          customerId: customerId || '',
          invoiceLineId: invoiceLineId || '',
          productName: product.productVariants?.[0]?.name || '',
          productVariantId:
            selectedVariantId != null ? Number(selectedVariantId) : 0,
          skuCode: product.productVariants?.[0]?.sku || '',
          mappedProductName: currentLine.product_name || '',
          mappedSkuCode: currentLine.sku_code || '',
        }).unwrap();

        // Update invoice evaluate_status to false
        const mutationQuery = {
          update_turnoverinvoice_by_pk: {
            __args: {
              pk_columns: {
                id: invoiceId,
              },
              _set: {
                evaluate_status: false,
                lastUpdatedBy:
                  `${userData?.firstName?.trim()} ${userData?.lastName?.trim()}`.trim(),
              },
            },
            evaluate_status: true,
            lastUpdatedBy: true,
          },
        };

        await updateInvoiceStatusReq({
          sellerWorkspaceId: workspaceId,
          query: mutationQuery,
        }).unwrap();

        dispatch(
          updateActionToastData({
            visibility: true,
            title: 'Success',
            description: 'Product remapped successfully.',
            type: MultiToastType.SUCCESS,
          })
        );

        onSuccess();
        onClose();
      } catch (e: any) {
        dispatch(
          updateActionToastData({
            visibility: true,
            title: 'Mapping Error',
            description:
              e?.data?.message ||
              'Something went wrong while mapping the product.',
            type: MultiToastType.ERROR,
          })
        );
      }
    },
    [
      invoiceId,
      invoiceLineId,
      customerId,
      workspaceId,
      userData,
      getInvoiceLineDetailsReq,
      remapProductReq,
      updateInvoiceStatusReq,
      onSuccess,
      onClose,
    ]
  );

  useEffect(() => {
    setPageNo(1);
  }, [appliedFilters]);

  useEffect(() => {
    if (drawerOpen) {
      const defaultSearch = (invoiceProductName ?? '').trim();
      dispatch(updateSearchKey(defaultSearch));
      setLocalSearchKey(defaultSearch);
      setPageNo(1);
      setAccumulatedProducts([]);
    } else {
      dispatch(updateSearchKey(''));
      setDefaultSearchCleared(false);
    }
  }, [drawerOpen, invoiceProductName]);

  // After drawer opens, auto-open search UI with invoice product name as search key (after 2s)
  useEffect(() => {
    if (!drawerOpen) return;
    const defaultSearch = (invoiceProductName ?? '').trim();
    dispatch(updateSearchKey(defaultSearch));
    dispatch(updateSearchActive(true));
    dispatch(updateSearchActiveScreen('product-remap-drawer'));
  }, [drawerOpen, invoiceProductName]);

  useEffect(() => {
    if (!drawerOpen) return;
    const unsubscribe = store.subscribe(() => {
      const state = store.getState();
      const applied = getAppliedFilters(state);
      const sig = JSON.stringify(applied ?? {});
      if (lastAppliedSigRef.current !== sig) {
        lastAppliedSigRef.current = sig;
        setFilterTrigger((t) => t + 1);
      }
    });
    return unsubscribe;
  }, [drawerOpen]);

  const appliedFiltersSig = useMemo(
    () => JSON.stringify(appliedFilters ?? {}),
    [appliedFilters]
  );

  useEffect(() => {
    lastAppliedSigRef.current = appliedFiltersSig;
  }, [appliedFiltersSig]);

  useEffect(() => {
    if (!drawerOpen || !workspaceId) return;
    const body = {
      categoryCodes: getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.categories
      ),
      divisionIds: getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.divisions
      ),
      cfaIds: getSelectedFilterIds(appliedFilters, ListInputItemOptions.cfa),
      statusFilter: getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.activeStatus
      ).join(','),
      schemeType: getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.schemeType
      ),
      segmentIds: getSelectedFilterIds(
        appliedFilters,
        ListInputItemOptions.ProductSegments
      ),
      skuCode:
        appliedFilters?.stringInputItem?.[StringInputItemOptions.skuCode] ?? '',
    };
    const search = localSearchKey.trim();
    const hasFilters =
      (body.categoryCodes?.length ?? 0) > 0 ||
      (body.divisionIds?.length ?? 0) > 0 ||
      (body.cfaIds?.length ?? 0) > 0 ||
      (body.schemeType?.length ?? 0) > 0 ||
      (body.segmentIds?.length ?? 0) > 0 ||
      (body.statusFilter?.length ?? 0) > 0 ||
      (body.skuCode?.trim?.()?.length ?? 0) > 0;
    getProductsReq({
      workspaceId,
      params: {
        sellerWorkspaceId: workspaceId,
        pageNo,
        pageSize: PAGE_SIZE,
      },
      body: {
        includeFacets: true,
        includeDivisions: true,
        includeCfas: true,
        includeCategoryCodesList: true,
        groupByProduct: true,
        sortDirection: 'ASC',
        sortBy: 'sortOrder',
        ...body,
        ...(search ? { searchKey: search } : {}),
        ...(!search && !hasFilters ? { includeAllProducts: true } : {}),
      },
    });
  }, [
    drawerOpen,
    workspaceId,
    pageNo,
    localSearchKey,
    appliedFiltersSig,
    appliedFilters,
    filterTrigger,
    searchTrigger,
  ]);

  useEffect(() => {
    if (!drawerOpen || !getProductsRes?.isSuccess || !getProductsRes?.data)
      return;
    const res = getProductsRes.data;
    const products = res?.products ?? [];
    setTotalRecords(res?.total ?? 0);
    if (pageNo === 1) {
      setAccumulatedProducts(products);
    } else {
      setAccumulatedProducts((prev) => [...prev, ...products]);
    }
  }, [drawerOpen, getProductsRes?.isSuccess, getProductsRes?.data, pageNo]);

  const hasMore = totalRecords > 0 && accumulatedProducts.length < totalRecords;
  const isLoadingMore = getProductsRes?.isLoading && pageNo > 1;

  const effectiveSearchDefaultValue = defaultSearchCleared
    ? ''
    : (invoiceProductName ?? '').trim();

  return {
    actionToastData,
    data: accumulatedProducts,
    isLoading: getProductsRes?.isLoading && pageNo === 1,
    isLoadingMore,
    hasMore,
    loadMore,
    onSearchEnter,
    onCancelSearch,
    remapProduct,
    effectiveSearchDefaultValue,
  };
};
