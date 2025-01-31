import { Api } from '../api/root-api';

import {
  GetConnectedUsersApiRequest,
  GetConnectedUsersApiResponse,
  CreateLinkApiRequest,
  CreateLinkApiResponse,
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
    createLinkUserApi: builder.mutation<
      CreateLinkApiResponse,
      CreateLinkApiRequest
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
  useCreateLinkUserApiMutation,
  useLazyUpdateWahaLinkQRCodeQuery
} = getConnectedUsersDataApi;
