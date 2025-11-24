import {
  getAppliedFilters,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getSelectedCustomerDetails,
  StringInputItemOptions,
  useAppSelector,
  useEditOrderMutation,
  useGetCfaProductsListMutation,
  useUpdateActiveOrderItemMutation,
  getChatActionDrawer,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { CurrentPage } from './interface';
import { ALL_ROUTES } from '@zonofi/shared';
import _ from 'lodash';

interface useAllProductsProps {
  editOrderResponse: ReturnType<typeof useEditOrderMutation>[1];
  addToCartAPIResponse: ReturnType<typeof useUpdateActiveOrderItemMutation>[1];
}
export const useAllProducts = ({
  editOrderResponse,
  addToCartAPIResponse,
}: useAllProductsProps) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const currentChannel = useAppSelector(getCurrentChannel);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const searchText = useAppSelector(getSearchKey);

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(40);
  //   const [searchQuery, setSearchQuery] = useState('');

  const [fetchProducts, fetchProductsResponse] =
    useGetCfaProductsListMutation();
  const [productVariantIdToEditStateMap, setProductVariantIdToEditStateMap] =
    useState<Record<number, { isLoading?: boolean; isAdding?: boolean }>>({});
  const currentPage: CurrentPage = useMemo(() => {
    const pathName = window.location.pathname;
    if (pathName.includes('customers/manual'))
      return CurrentPage.SEARCH_AND_ADD_PRODUCT;
    if (pathName.includes('/customers')) {
      return CurrentPage.CUSTOMERS_PAGE;
    }
    if (pathName === ALL_ROUTES.THREAD_GROUPS_ROUTE.path) {
      return CurrentPage.THREAD_GROUPS;
    }
    return CurrentPage.THREADS;
  }, []);

  console.log('currentPage', currentPage);
  const customerId = useMemo(
    () =>
      currentPage === CurrentPage.THREADS
        ? currentChannel?.customerId
        : [
              CurrentPage.SEARCH_AND_ADD_PRODUCT,
              CurrentPage.CUSTOMERS_PAGE,
            ].includes(currentPage)
          ? selectedCustomer?.id
          : currentPage === CurrentPage.THREAD_GROUPS
            ? actionDrawer?.customerId || ''
            : '',
    [currentChannel, currentPage, selectedCustomer]
  );

  const buildFilter: any = useCallback(() => {
    const selectedFilters =
      appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem);
    let filterResult;
    if (selectedFilters) {
      let temp: any[] = [];
      let selectedDivisions: any[] = [];
      let selectedCFAs: any[] = [];
      let selectedStatus: any;
      let selectedCollections: any;
      let selectedInventories: any[] = [];
      let selectedStocks: any[] = [];
      const findDiv = selectedFilters.find((x) => x[0] === 'Divisions');
      const findStatus = selectedFilters.find((x) => x[0] === 'Status ');
      const findCFA = selectedFilters.find((x) => x[0] === 'CFAs');

      const findCollections = selectedFilters.find((x) => x[0] === 'Category');
      const findInventories = selectedFilters.find(
        (x) => x[0] === 'CFA Inventory'
      );
      const findStocks = selectedFilters.find((x) => x[0] === 'Stock Level');
      selectedDivisions = !_.isUndefined(findDiv) ? findDiv[1] : [];
      selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];
      selectedCollections = !_.isUndefined(findCollections)
        ? findCollections[1]
        : [];
      selectedInventories = !_.isUndefined(findInventories)
        ? findInventories[1]
        : [];
      selectedStocks = !_.isUndefined(findStocks) ? findStocks[1] : [];
      selectedCFAs = !_.isUndefined(findCFA) ? findCFA[1] : [];
      const findCategories = selectedFilters.find((x) => x[0] === 'Categories');
      const selectedCategories = !_.isUndefined(findCategories)
        ? findCategories[1]
        : [];
      selectedFilters
        .filter(
          (x) =>
            x[0] !== 'Divisions' &&
            'Status ' &&
            'Category' &&
            'CFA Inventory' &&
            'Stock Level'
        )
        ?.map((x) => (temp = [...temp, ...x[1]]));
      const collections = selectedCollections
        ?.filter((x) => x.selected)
        ?.map((x) => x.id);
      const finalCollections = collections?.map((x) => x?.toString());
      const categories = selectedCategories
        ?.filter((x) => x.selected)
        ?.map((x) => x.id);
      const finalCategories = categories?.map((x) => x?.toString());
      filterResult = {
        statusFilter: selectedStatus
          .filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        inventoryFilter: selectedInventories
          .filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        stockFilter: selectedStocks
          .filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        divisionIds: selectedDivisions
          ?.filter((x) => x.selected)
          .map((x) => x.id),
        cfaIds: selectedCFAs?.filter((x) => x.selected).map((x) => x.id),
        collectionIds: finalCollections,
        categoryCodes: finalCategories,
      };
    }
    const skuCode = appliedFilters?.stringInputItem
      ? appliedFilters?.stringInputItem[StringInputItemOptions.skuCode]
      : '';
    if (skuCode || selectedFilters) {
      return {
        ...filterResult,
        skuCode: skuCode,
      };
    }
    return {};
  }, [appliedFilters]);
  const triggerFetchProducts = useCallback(() => {
    const filters = buildFilter();
    fetchProducts({
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        pageNo,
        pageSize: pageSize,
        customerId: customerId,
      },
      body: {
        customerId: customerId,
        includeFacets: false,
        includeDivisions: true,
        includeCfas: true,
        includeCategoryCodesList: true,
        sortDirection: 'ASC',
        ...filters,
        ...(searchText ? { searchKey: searchText } : {}),
      },
      dispatchFilter:
        _.isEmpty(filters?.divisionIds) && _.isEmpty(filters?.cfaIds),
    });
  }, [
    customerId,
    pageSize,
    searchText,
    selectedPrincipal?.sellerId,
    buildFilter,
    pageNo,
    searchText,
    buildFilter,
  ]);

  useEffect(() => {
    if (((searchText && searchText?.length) || 0) > 0) {
      setPageNo(1);
    }
  }, [searchText]);
  useEffect(() => {
    setPageNo(1);
  }, [appliedFilters]);
  useEffect(() => {
    if (editOrderResponse.isLoading) {
      const pvid =
        editOrderResponse?.originalArgs?.body?.lines?.[0]?.productVariantId;
      if (pvid) {
        setProductVariantIdToEditStateMap((prev) => {
          return {
            ...prev,
            [pvid]: { isLoading: true },
          };
        });
      } else {
        setProductVariantIdToEditStateMap((prev) => {
          const newObj: Record<string, any> = {};
          for (const key in prev) {
            newObj[key.toString()] = { isLoading: false };
          }
          return newObj;
        });
      }
    }
    if (editOrderResponse.isSuccess || editOrderResponse.isError) {
      setProductVariantIdToEditStateMap((prev) => {
        const newObj: Record<string, any> = {};
        for (const key in prev) {
          newObj[key.toString()] = { isLoading: false };
        }
        return newObj;
      });
    }
  }, [editOrderResponse]);

  useEffect(() => {
    if (addToCartAPIResponse.isLoading) {
      const pvid =
        addToCartAPIResponse?.originalArgs?.body?.lines?.[0]?.productVariantId;
      if (pvid) {
        setProductVariantIdToEditStateMap((prev) => {
          return {
            ...prev,
            [pvid]: { isAdding: true },
          };
        });
      } else {
        setProductVariantIdToEditStateMap((prev) => {
          const newObj: Record<string, any> = {};
          for (const key in prev) {
            newObj[key.toString()] = { isLoading: false };
          }
          return newObj;
        });
      }
    }
    if (addToCartAPIResponse.isSuccess || addToCartAPIResponse.isError) {
      setProductVariantIdToEditStateMap((prev) => {
        const newObj: Record<string, any> = {};
        for (const key in prev) {
          newObj[key.toString()] = { isAdding: false };
        }
        return newObj;
      });
    }
  }, [addToCartAPIResponse]);

  useEffect(() => {
    triggerFetchProducts();
  }, [triggerFetchProducts]);

  return {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    fetchProductsResponse,
    productVariantIdToEditStateMap,
  };
};
