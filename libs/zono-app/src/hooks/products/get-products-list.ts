import { useEffect, useMemo } from 'react';
import {
  useGetProductsListMutation,
  useGetCfaProductsListMutation,
  useGetLoggedInUserType,
  useAppSelector,
  getIsDistributorFlow,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  getMobileAppliedFilterByScreen,
  MobileSiftScreen,
  ListFilterKeys,
  TreeFilterKeys,
  SortDirection,
} from '@zonofi/seller-rtk-store';
import { isEmpty, isUndefined } from 'lodash';
import {
  getSelectedFilterIds,
  getProcessedTreeFilterStatus,
} from '../../smart-filter';
import { shallowEqual } from 'react-redux';

interface GetProductsRequest {
  pageNo?: number;
  pageSize?: number;
  searchKey?: string;
  orderCfaId?: string[];
  resetPageNo?: () => void;
  productVariantId?: number;
  customerId?: string;
  screen?: string;
  isSearchPaginated?: boolean;
  needApiCall?: boolean;
}

export const useGetProductsList = (props: GetProductsRequest) => {
  const {
    pageNo = 1,
    pageSize = 20,
    searchKey = '',
    orderCfaId,
    resetPageNo,
    productVariantId,
    screen = '',
    isSearchPaginated = false,
    needApiCall = true,
  } = props;

  const [fetchProducts, productsResponse] = useGetProductsListMutation();
  const [fetchProductsByCustomer, productsByCustomerResponse] =
    useGetCfaProductsListMutation();

  const loggedInUserType = useGetLoggedInUserType();
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.PRODUCTS),
    shallowEqual
  );

  const treeFilter = appliedFilters?.treeFilter;
  const restFilters = useMemo(() => {
    if (!appliedFilters) return {};
    const { treeFilter, ...rest } = appliedFilters;
    return rest;
  }, [appliedFilters]);

  const isByCustomer =
    (!isUndefined(props?.customerId) ||
      screen === 'product' ||
      isDistributorFlow) &&
    loggedInUserType !== 'distributor';

  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const customerId = props?.customerId || selectedPrincipal?.inviteId;

  const selectedSortField = restFilters?.sortFilter;
  const cfaFilter = getSelectedFilterIds(restFilters, ListFilterKeys.Cfa);
  const divisionFilter = getSelectedFilterIds(
    restFilters,
    ListFilterKeys.Divisions
  );
  const statusFilter = getSelectedFilterIds(
    restFilters,
    ListFilterKeys.Status
  )?.[0];
  const schemeTypeFilter = getSelectedFilterIds(
    restFilters,
    ListFilterKeys.SchemeType
  );
  const treeFilterType = getSelectedFilterIds(
    appliedFilters,
    TreeFilterKeys.ProductStatus
  );
  const treeFilterStatus = getProcessedTreeFilterStatus(
    treeFilter?.[TreeFilterKeys.ProductStatus]
  );

  const fetch = isByCustomer ? fetchProductsByCustomer : fetchProducts;
  const response = isByCustomer ? productsByCustomerResponse : productsResponse;

  const filters = useMemo(() => {
    const segmentIds =
      treeFilterStatus?.type === 'segment' ? treeFilterStatus.ids : undefined;
    const categoryCodes =
      treeFilterStatus?.type === 'category' ? treeFilterStatus.ids : undefined;

    return {
      cfaIds: orderCfaId ? orderCfaId : cfaFilter,
      divisionIds: divisionFilter,
      schemeType: schemeTypeFilter,
      statusFilter,
      skuCode: '',
      ...(segmentIds ? { segmentIds } : {}),
      ...(categoryCodes ? { categoryCodes } : {}),
    };
  }, [
    orderCfaId?.join(','),
    cfaFilter?.join(','),
    divisionFilter?.join(','),
    schemeTypeFilter?.join(','),
    statusFilter,
    treeFilterStatus?.type,
    treeFilterStatus?.ids?.join(''),
  ]);

  const getProducts = () => {
    fetch({
      params: {
        ...(isByCustomer ? { customerId } : {}),
        pageNo,
        pageSize,
        sellerWorkspaceId,
      },
      workspaceId: sellerWorkspaceId,
      body: {
        includeCategoryCodesList: false,
        includeCategoryTreeList: true,
        includeDivisions: true,
        includeCfas: true,
        sortDirection: selectedSortField?.direction || SortDirection.ASCENDING,
        sortBy: selectedSortField?.field || '',
        ...(isByCustomer ? { customerId } : {}),
        ...(productVariantId ? { productVariantId } : filters),
      },
      dispatchFilter:
        Object.values(filters).every((x) => isUndefined(x) || isEmpty(x)) &&
        isEmpty(treeFilterType),
    });
  };

  const getProductsSearch = () => {
    fetch({
      workspaceId: sellerWorkspaceId || workspaceId,
      body: {
        searchKey,
        ...(isByCustomer ? { customerId } : {}),
        cfaIds: orderCfaId ? orderCfaId : [],
      },
      params: {
        ...(isSearchPaginated
          ? { pageNo, pageSize }
          : { pageNo: 1, pageSize: 200 }),
      },
    });
  };

  const outputResponse = useMemo(() => {
    const products = response?.data?.products
      ?.flatMap((x) => x.productVariants)
      .map?.((pv) => {
        const { isActiveForOrderCfaIds, cfas = [] } = pv;
        const cfaId =
          orderCfaId?.[0] || (loggedInUserType === 'cfa' && cfas?.[0]?.cfaId);
        const isLocked = !!cfaId && !isActiveForOrderCfaIds?.includes?.(cfaId);
        return { ...pv, isLocked };
      });
    return { ...response, data: { ...response?.data, products: products } };
  }, [response]);

  useEffect(() => {
    if (!needApiCall) return;
    if (searchKey?.length > 2) {
      getProductsSearch();
    } else {
      getProducts();
    }
  }, [searchKey, pageNo, filters, needApiCall]);

  useEffect(() => {
    if (pageNo !== 1) {
      resetPageNo?.();
    }
  }, [filters]);

  useEffect(() => {
    if (searchKey?.length && isSearchPaginated) {
      resetPageNo?.();
    }
  }, [searchKey, isSearchPaginated]);

  return {
    getProducts,
    productsResponse: outputResponse,
  };
};
