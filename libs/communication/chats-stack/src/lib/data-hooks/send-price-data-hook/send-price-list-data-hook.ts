import {
  Cfa,
  PriceListSearchResponse,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  usePriceListSearchMutation,
} from '@zonofi/seller-rtk-store';
import * as React from 'react';

export interface IuseSendPriceListDataHookProps {}
export interface responseType {
  searchPriceListAPIResponse: PriceListSearchResponse | undefined;
}

export interface PriceListItemForPayload {
  productVariantId: number;
  name: string;
  ptr: number;
  newPrice: number;
  pts: number;
  cfas: Cfa[];
  sku: string;
  isModified: boolean;
}

export const useSendPriceListDataHook = (
  props: IuseSendPriceListDataHookProps
): responseType => {
  // API things
  const [searchPriceListAPI, searchPriceListAPIResponse] =
    usePriceListSearchMutation();

  // Global Data
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentChannel = useAppSelector(getCurrentChannel);

  // react hooks
  React.useEffect(() => {
    searchPriceListAPI({
      customerId: currentChannel?.customerId || '',
      sellerWorkspaceId: currentChannel?.sellerWorkspaceId || workspaceId,
    });
  }, []);

  React.useEffect(() => {
    if (
      searchPriceListAPIResponse?.isSuccess &&
      (searchPriceListAPIResponse?.data?.priceList?.exclusivePriceListId ||
        searchPriceListAPIResponse?.data?.priceList?.globalPriceListId)
    ) {
      // const
      // setPriceListItems()
    }
  }, [searchPriceListAPIResponse]);

  return {
    searchPriceListAPIResponse: searchPriceListAPIResponse?.data,
  };
};
