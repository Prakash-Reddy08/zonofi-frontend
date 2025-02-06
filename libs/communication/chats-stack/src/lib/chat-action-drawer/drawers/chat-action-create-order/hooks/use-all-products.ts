import {
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getSelectedCustomerDetails,
  useAppSelector,
  useEditOrderMutation,
  useGetCfaProductsListMutation,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { CurrentPage } from './interface';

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
    return CurrentPage.THREADS;
  }, []);
  const customerId = useMemo(
    () =>
      currentPage === CurrentPage.THREADS
        ? currentChannel?.customerId
        : [
            CurrentPage.SEARCH_AND_ADD_PRODUCT,
            CurrentPage.CUSTOMERS_PAGE,
          ].includes(currentPage)
        ? selectedCustomer?.id
        : '',
    [currentChannel, currentPage, selectedCustomer]
  );
  const triggerFetchProducts = useCallback(() => {
    fetchProducts({
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        pageNo: 1,
        pageSize: pageSize,
        customerId: customerId,
      },
      body: {
        customerId: customerId,
        includeFacets: false,
        includeDivisions: false,
        includeCfas: false,
        includeCategoryCodesList: true,
        sortDirection: 'ASC',
        ...(searchText ? { searchKey: searchText } : {}),
      },
    });
  }, [customerId, pageSize, searchText, selectedPrincipal?.sellerId]);

  useEffect(() => {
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
        includeDivisions: false,
        includeCfas: false,
        includeCategoryCodesList: true,
        sortDirection: 'ASC',
        ...(searchText ? { searchKey: searchText } : {}),
      },
    });
  }, [pageNo]);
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
