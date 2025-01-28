import {
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  LineInOrder,
  POLineData,
  useAppSelector,
  useEditOrderMutation,
  useGetCfaProductsListMutation,
  useGetOrderDetailsMutation,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';
import { ProductDetailsList } from './interface';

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

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(40);
  const [searchQuery, setSearchQuery] = useState('');

  const [fetchProducts, fetchProductsResponse] =
    useGetCfaProductsListMutation();
  const [productVariantIdToEditStateMap, setProductVariantIdToEditStateMap] =
    useState<Record<number, { isLoading?: boolean; isAdding?: boolean }>>({});
  const triggerFetchProducts = useCallback(() => {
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
  }, [
    currentChannel?.customerId,
    pageNo,
    pageSize,
    searchQuery,
    selectedPrincipal?.sellerId,
  ]);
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
    if (editOrderResponse.isSuccess) {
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
    if (addToCartAPIResponse.isSuccess) {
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
    searchQuery,
    setSearchQuery,
    fetchProductsResponse,
    productVariantIdToEditStateMap,
  };
};
