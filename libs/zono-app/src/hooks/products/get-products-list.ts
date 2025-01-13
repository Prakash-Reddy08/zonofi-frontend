import {
  useGetProductsListMutation,
  useGetCfaProductsListMutation,
  useGetLoggedInUserType,
  useAppSelector,
  getIsDistributorFlow,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  getAppliedFilters,
  StringInputItemOptions,
  getSelectedFilterIds,
  ListInputItemOptions,
  getSelectedChipCategory,
  getFilters,
} from '@zonofi/seller-rtk-store';
import { isUndefined } from 'lodash';
import { useEffect, useMemo } from 'react';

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
  const appliedFilters = useAppSelector(getAppliedFilters);
  const selectedCategory = useAppSelector(getSelectedChipCategory);
  const categories =
    useAppSelector(getFilters)?.listInputItem?.[
      ListInputItemOptions.categories
    ];

  const isByCustomer =
    (!isUndefined(props?.customerId) ||
      screen === 'product' ||
      isDistributorFlow) &&
    loggedInUserType !== 'distributor';

  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;
  const customerId = props?.customerId || selectedPrincipal?.inviteId;

  const selectedSortField = appliedFilters?.sortField;
  const skuCodeFilter =
    appliedFilters?.stringInputItem?.[StringInputItemOptions.skuCode];
  const cfaFilter = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.cfa
  );
  const divisionFilter = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.divisions
  );
  const statusFilter = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.status
  )?.[0];
  const schemeTypeFilter = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.schemeType
  );
  const categoryCodesFilter =
    selectedCategory?.categoryCode === 'All'
      ? []
      : selectedCategory?.categoryCode
      ? [selectedCategory?.categoryCode]
      : [];

  const fetch = isByCustomer ? fetchProductsByCustomer : fetchProducts;
  const response = isByCustomer ? productsByCustomerResponse : productsResponse;

  const getProducts = () => {
    const filters = {
      cfaIds: cfaFilter,
      divisionIds: divisionFilter,
      schemeType: schemeTypeFilter,
      statusFilter,
      skuCode: skuCodeFilter,
      categoryCodes: categoryCodesFilter,
    };

    fetch({
      params: {
        ...(isByCustomer ? { customerId } : {}),
        pageNo: pageNo,
        pageSize: pageSize,
        sellerWorkspaceId: sellerWorkspaceId,
      },
      workspaceId: sellerWorkspaceId,
      body: {
        includeCategoryCodesList: true,
        includeCategoryTreeList: true,
        includeDivisions: true,
        includeCfas: true,
        sortDirection: selectedSortField.direction,
        sortBy: selectedSortField.field,
        ...(isByCustomer ? { customerId } : {}),
        ...(productVariantId
          ? { productVariantId }
          : {
              cfaIds: orderCfaId ? orderCfaId : cfaFilter,
              divisionIds: divisionFilter,
              schemeType: schemeTypeFilter,
              statusFilter,
              skuCode: skuCodeFilter,
              categoryCodes: categoryCodesFilter,
            }),
      },
      dispatchFilter:
        !categories &&
        Object.values(filters)
          .flatMap((x) => x)
          .filter((x) => x).length === 0,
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
          orderCfaId?.[0] || loggedInUserType === 'cfa'
            ? cfas?.[0]?.cfaId
            : undefined;
        const isLocked = cfaId
          ? !isActiveForOrderCfaIds?.includes?.(cfaId)
          : false;
        return { ...pv, isLocked: isLocked };
      });
    return { ...response, data: { ...response?.data, products: products } };
  }, [response]);

  useEffect(() => {
    if (pageNo !== 1) {
      resetPageNo && resetPageNo();
    }
  }, [appliedFilters, selectedCategory]);

  useEffect(() => {
    if (searchKey?.length && isSearchPaginated) resetPageNo && resetPageNo();
  }, [searchKey]);

  useEffect(() => {
    if (searchKey) {
      if (searchKey.length > 2) getProductsSearch();
    } else {
      getProducts();
    }
  }, [searchKey, pageNo, appliedFilters, selectedCategory]);

  return {
    getProducts,
    productsResponse: outputResponse,
  };
};
