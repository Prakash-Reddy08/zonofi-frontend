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
import { useEffect, useMemo } from 'react';
import { getSelectedMobileFilterIds } from '../../smart-filter';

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
  } = props;

  const [fetchProducts, productsResponse] = useGetProductsListMutation();
  const [fetchProductsByCustomer, productsByCustomerResponse] =
    useGetCfaProductsListMutation();

  const loggedInUserType = useGetLoggedInUserType();
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.PRODUCTS)
  );

  const isByCustomer =
    (!isUndefined(props?.customerId) ||
      screen === 'product' ||
      isDistributorFlow) &&
    loggedInUserType !== 'distributor';

  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const customerId = props?.customerId || selectedPrincipal?.inviteId;

  const selectedSortField = appliedFilters?.sortFilter;
  const cfaFilter = getSelectedMobileFilterIds(
    appliedFilters,
    ListFilterKeys.Cfa
  );
  const divisionFilter = getSelectedMobileFilterIds(
    appliedFilters,
    ListFilterKeys.Divisions
  );
  const statusFilter = getSelectedMobileFilterIds(
    appliedFilters,
    ListFilterKeys.Status
  )?.[0];
  const schemeTypeFilter = getSelectedMobileFilterIds(
    appliedFilters,
    ListFilterKeys.SchemeType
  );
  const categoryCodes = getSelectedMobileFilterIds(
    appliedFilters,
    TreeFilterKeys.Categories
  );

  const fetch = isByCustomer ? fetchProductsByCustomer : fetchProducts;
  const response = isByCustomer ? productsByCustomerResponse : productsResponse;

  const getProducts = () => {
    const filters = {
      cfaIds: orderCfaId ? orderCfaId : cfaFilter,
      divisionIds: divisionFilter,
      schemeType: schemeTypeFilter,
      statusFilter,
      skuCode: '',
      categoryCodes: categoryCodes,
    };
    console.log(
      Object.values(filters).every((x) => isUndefined(x) || isEmpty(x))
    );
    fetch({
      params: {
        ...(isByCustomer ? { customerId } : {}),
        pageNo: pageNo,
        pageSize: pageSize,
        sellerWorkspaceId: sellerWorkspaceId,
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
      dispatchFilter: Object.values(filters).every(
        (x) => isUndefined(x) || isEmpty(x)
      ),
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
          ? { pageNo: pageNo, pageSize: pageSize }
          : {
              pageNo: 1,
              pageSize: 200,
            }),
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
        return { ...pv, isLocked: isLocked };
      });
    return { ...response, data: { ...response?.data, products: products } };
  }, [response]);

  useEffect(() => {
    if (pageNo !== 1) {
      resetPageNo && resetPageNo();
    }
  }, [appliedFilters]);

  useEffect(() => {
    if (searchKey?.length && isSearchPaginated) resetPageNo && resetPageNo();
  }, [searchKey]);

  useEffect(() => {
    if (searchKey) {
      if (searchKey.length > 2) getProductsSearch();
    } else {
      getProducts();
    }
  }, [searchKey, pageNo, appliedFilters]);

  return {
    getProducts,
    productsResponse: outputResponse,
  };
};
