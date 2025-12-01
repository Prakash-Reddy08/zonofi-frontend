import {
  getChatActionDrawer,
  getCurrentChannel,
  getSearchKey,
  getSelectedCustomerDetails,
  getWorkspaceId,
  useAppSelector,
  useEditOrderMutation,
  useGetCampaignProductsMutation,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';
import { CurrentPage } from './interface';

interface useRecommendedProductsProps {
  callCartAPI: (val: {
    workspaceId: string;
    customerId: string;
    sellerWorkspaceId: string;
  }) => void;
  editOrderResponse: ReturnType<typeof useEditOrderMutation>[1];
  addToCartAPIResponse: ReturnType<typeof useUpdateActiveOrderItemMutation>[1];
}

export const useRecommendedProducts = ({
  callCartAPI,
  editOrderResponse,
  addToCartAPIResponse,
}: useRecommendedProductsProps) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentChannel = useAppSelector(getCurrentChannel);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const searchText = useAppSelector(getSearchKey);

  const campaignId = actionDrawer?.entityId as string;

  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(40);
  const [productVariantIdToEditStateMap, setProductVariantIdToEditStateMap] =
    useState<Record<number, { isLoading?: boolean; isAdding?: boolean }>>({});

  const [fetchCampaignProducts, fetchCampaignProductsResponse] =
    useGetCampaignProductsMutation();

  const currentPage: CurrentPage = useMemo(() => {
    const pathName = window.location.pathname;
    if (pathName.includes('customers/manual'))
      return CurrentPage.SEARCH_AND_ADD_PRODUCT;
    if (pathName.includes('/customers')) {
      return CurrentPage.CUSTOMERS_PAGE;
    }
    if (pathName.includes('/groups')) {
      return CurrentPage.GROUP_THREADS;
    }
    return CurrentPage.THREADS;
  }, []);

  const customerId = useMemo(
    () =>
      currentPage === CurrentPage.THREADS
        ? currentChannel?.customerId || actionDrawer?.customerId
        : [
              CurrentPage.SEARCH_AND_ADD_PRODUCT,
              CurrentPage.CUSTOMERS_PAGE,
              CurrentPage.GROUP_THREADS,
            ].includes(currentPage)
          ? selectedCustomer?.id
          : '',
    [actionDrawer, currentChannel, currentPage, selectedCustomer]
  );

  useEffect(() => {
    fetchCampaignProducts({
      workspaceId: workspaceId,
      campaignId,
      sellerWorkspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageSize,
      ...(searchText ? { searchKey: searchText } : {}),
      customerId: customerId,
    });
  }, [searchText, pageNo, pageSize]);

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

  return {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    fetchCampaignProductsResponse,
    productVariantIdToEditStateMap,
  };
};
