import { Api } from '../api';
import { PriceListResponse, PriceListRequest } from './modal';

export const priceListApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    priceList: builder.query<PriceListResponse, PriceListRequest>({
      query: (args) => ({
        url: `hub/commerce-v2/pricing/all/${args.sellerWorkSpaceId}`,
        method: 'GET',
        params: { sellerWorkspaceId: args.sellerWorkSpaceId },
      }),
    }),
  }),
});

export const { useLazyPriceListQuery } = priceListApi;
