import {
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetCfaProductsListMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';

export const useAllProducts = () => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const currentChannel = useAppSelector(getCurrentChannel);

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(40);
  const [searchQuery, setSearchQuery] = useState('');

  const [fetchProducts, fetchProductsResponse] =
    useGetCfaProductsListMutation();

  useEffect(() => {
    fetchProducts({
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        pageNo: pageNo,
        pageSize: pageSize,
        customerId: currentChannel?.customerId,
      },
      body: {
        customerId: currentChannel?.customerId,
        includeFacets: false,
        includeDivisions: false,
        includeCfas: false,
        includeCategoryCodesList: true,
        sortDirection: 'ASC',
        ...(searchQuery ? { searchKey: searchQuery } : {}),
      },
    });
  }, [searchQuery, pageNo, pageSize]);

  return {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    searchQuery,
    setSearchQuery,
    fetchProductsResponse,
  };
};
