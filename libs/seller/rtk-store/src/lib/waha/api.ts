import { Api } from '../api/root-api';

import {
  GetConnectedUsersApiRequest,
  GetConnectedUsersApiResponse,
  CreateWahaLinkApiRequest,
  CreateWahaLinkApiResponse,
  UpdateWahaLinkQRCodeResponse,
  UpdateWahaLinkQRCodeRequest
} from './model';

export const getConnectedUsersDataApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getConnectedUsersDataApi: builder.query<
      GetConnectedUsersApiResponse[],
      GetConnectedUsersApiRequest
    >({
      query(args) {
        return {
          url: `hub/orgs/api/whatsapp-config`,
          method: 'GET',
          params: args,
        };
      },
    }),
    updateWahaLinkQRCode: builder.query<
     UpdateWahaLinkQRCodeResponse,
      UpdateWahaLinkQRCodeRequest
    >({
      query(arg) {
        return {
          url: 'hub/orgs/api/whatsapp-config',
          method: 'GET',
          params: arg,
        };
      },
    }),
    createWahaLinkUserApi: builder.mutation<
      CreateWahaLinkApiResponse,
      CreateWahaLinkApiRequest
    >({
      query(arg) {
        return {
          url: `hub/orgs/api/whatsapp-config?sellerWorkspaceId=${arg?.params?.sellerWorkspaceId}`,
          method: 'POST',
          body: arg?.body,
          params: arg?.params,
        };
      },
    }),
  }),
});

export const {
  useLazyGetConnectedUsersDataApiQuery,
  useCreateWahaLinkUserApiMutation,
  useLazyUpdateWahaLinkQRCodeQuery
} = getConnectedUsersDataApi;
