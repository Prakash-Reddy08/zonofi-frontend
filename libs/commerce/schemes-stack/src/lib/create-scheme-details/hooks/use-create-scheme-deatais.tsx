import {
  useAppSelector,
  getWorkspaceId,
  useGetProductsListMutation,
  getPrincipalWorkspaceDetails,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';


interface CreateSchemeDetailsProps {
}

export const useCreateSchemeDetails = () => {
  const [searchVal, setSearchVal] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
    const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

    const [productListApi, productListApiResponse] =
    useGetProductsListMutation();   
  const workspaceId = useAppSelector(getWorkspaceId);

  const onOpenProductsDropdown = () => {
    setIsInputFocused(true);
    onSearchProducts('');
  };


  const onSearchProducts = (val: string) => {
    setSearchVal(val);
    productListApi({
      workspaceId : selectedPrincipal.sellerId || workspaceId,
      body: {
        includeFacets: true,
        includeDivisions: true,
        includeCategoryCodesList: true,
        includeCfas: true,
        ...(val && val?.length > 0 ? { searchKey: val } : {}),
      },
      params: {
        pageNo: 1,
        pageSize: 10,
        customerId: selectedPrincipal?.inviteId,
      },
    });
  };


  const hideDropdown = useMemo(() => {
    if (isInputFocused) return false;
    return searchVal?.length === 0;
  }, [searchVal, isInputFocused]);





  useEffect(() => {
    onSearchProducts('');
  }, [isInputFocused]);

  return {
    onSearchProducts,
    onOpenProductsDropdown,
    searchVal,
    setSearchVal,
    isInputFocused,
    hideDropdown,
    setIsInputFocused,
    productListApiResponse
  };
};
