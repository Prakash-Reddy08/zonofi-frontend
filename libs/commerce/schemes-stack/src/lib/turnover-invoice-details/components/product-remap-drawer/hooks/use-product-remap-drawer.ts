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
  useAppSelector,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

interface useProductRemapDrawerProps {
  invoiceId: string;
  invoiceLineId: string;
  onClose: () => void;
  onSuccess: () => void;
  drawerOpen: boolean;
}

export const useProductRemapDrawer = ({
  invoiceId,
  invoiceLineId,
  onClose,
  onSuccess,
  drawerOpen,
}: useProductRemapDrawerProps) => {
  const actionToastData = useAppSelector(getActionToastData);
  const userData = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchKeyFromStore = useAppSelector(getSearchKey);
  const [localSearchKey, setLocalSearchKey] = useState('');
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [pageSize, setPageSize] = useState<number>(20);
  const [pageNo, setPageNo] = useState<number>(1);
  const [pagination, setPagination] = useState<{
    startRecord: number;
    endRecord: number;
    totalRecords: number;
  }>({
    startRecord: 0,
    endRecord: 0,
    totalRecords: 0,
  });
  const [filterTrigger, setFilterTrigger] = useState(0);
  const lastAppliedSigRef = useRef<string>('');

  const [getProductsReq, getProductsRes] = useGetProductsListMutation();
  const [remapProductReq] = useUpdateTurnoverInvoiceMutation();
  const [getExistingProductDataReq] = useLazyGetTurnoverInvoicesDetailsQuery();

  const onSearchEnter = useCallback(() => {
    setLocalSearchKey((searchKeyFromStore ?? '').trim());
    setPageNo(1);
  }, [searchKeyFromStore]);

  const onCancelSearch = useCallback(() => {
    setLocalSearchKey('');
    setPageNo(1);
  }, []);

  const remapProduct = useCallback(
    async (product: Product) => {
      try {
        const query = {
          turnoverinvoice: {
            turnoverinvoice_detail: {
              turnoverinvoice: {
                turnoverinvoice_lines_aggregate: {
                  __args: {
                    where: {
                      sku_code: {
                        _eq: product?.productVariants?.[0]?.sku,
                      },
                    },
                  },
                  aggregate: {
                    count: true,
                  },
                },
              },
            },
            __args: {
              where: {
                id: {
                  _eq: invoiceId,
                },
              },
            },
          },
        };

        const response = await getExistingProductDataReq({
          sellerWorkspaceId: workspaceId,
          query: query,
        }).unwrap();

        if (
          response?.turnoverinvoice?.[0]?.turnoverinvoice_detail
            ?.turnoverinvoice?.turnoverinvoice_lines_aggregate?.aggregate
            ?.count <= 0
        ) {
          remap(product);
        } else {
          dispatch(
            updateActionToastData({
              visibility: true,
              title: 'Mapping Error',
              description: 'This product is already mapped to another line.',
              type: MultiToastType.ERROR,
            })
          );
        }
      } catch (e) {
        dispatch(
          updateActionToastData({
            visibility: true,
            title: 'Mapping Error',
            description: 'Something went wrong while mapping the product.',
            type: MultiToastType.ERROR,
          })
        );
      }
    },
    [invoiceId]
  );

  const remap = useCallback(
    async (product: Product) => {
      try {
        const query = {
          update_turnoverinvoice_line_by_pk: {
            __args: {
              pk_columns: {
                id: invoiceLineId,
              },
              _set: {
                sku_code: product.productVariants?.[0]?.sku,
                product_name: product.productVariants?.[0]?.name,
                product_variant_id:
                  product.productVariants?.[0]?.productVariantId?.toString(),
                status: 'MAPPED',
                remark: 'Product remapped',
                lastUpdatedBy: `${userData?.firstName?.trim()} ${userData?.lastName?.trim()}`,
              },
            },
            id: true,
            sku_code: true,
            product_name: true,
            product_variant_id: true,
            remark: true,
            lastUpdatedBy: true,
          },
        };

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

        await remapProductReq({
          sellerWorkspaceId: workspaceId,
          query: query,
        }).unwrap();

        await remapProductReq({
          sellerWorkspaceId: workspaceId,
          query: mutationQuery,
        }).unwrap();

        onSuccess();
        onClose();
      } catch (error) {
        dispatch(
          updateActionToastData({
            visibility: true,
            title: 'Error',
            description: 'Error occured while trying to remap the product',
            type: MultiToastType.ERROR,
          })
        );
      }
    },
    [invoiceId, invoiceLineId]
  );

  useEffect(() => {
    setPageNo(1);
  }, [appliedFilters]);

  useEffect(() => {
    if (drawerOpen) setLocalSearchKey('');
  }, [drawerOpen]);

  useEffect(() => {
    if (
      drawerOpen &&
      (searchKeyFromStore ?? '').trim() === '' &&
      localSearchKey !== ''
    ) {
      setLocalSearchKey('');
    }
  }, [drawerOpen, searchKeyFromStore, localSearchKey]);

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
        pageSize,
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
    pageSize,
    localSearchKey,
    appliedFiltersSig,
    appliedFilters,
    filterTrigger,
  ]);

  useEffect(() => {
    if (getProductsRes?.isSuccess) {
      const data = getProductsRes?.data;
      setPagination({
        startRecord: data?.startRecord ?? 0,
        endRecord: data?.endRecord ?? 0,
        totalRecords: data?.total ?? 0,
      });
    }
  }, [getProductsRes]);

  return {
    actionToastData,
    data: getProductsRes?.data?.products ?? [],
    isLoading: getProductsRes?.isLoading,
    onSearchEnter,
    onCancelSearch,
    pageNo,
    pageSize,
    pagination,
    remapProduct,
    setPageNo,
    setPageSize,
  };
};
