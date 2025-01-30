import { Api } from '../api/root-api';

import {
  GetConnectedUsersApiRequest,
  GetConnectedUsersApiResponse,
  CreateWahaLinkApiRequest,
  CreateWahaLinkApiResponse,
} from './model';

export const getConnectedUsersDataApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getConnectedUsersDataApi: builder.query<
      GetConnectedUsersApiResponse[],
      GetConnectedUsersApiRequest
    >({
      query(payload: GetConnectedUsersApiRequest) {
        const { workspaceId } = payload;
        return {
          url: `hub/orgs/api/whatsapp-config?sellerWorkspaceId=${workspaceId}`,
          method: 'GET',
        };
      },
    }),
    updateWahaLinkQRCode: builder.query<
      GetConnectedUsersApiResponse[],
      GetConnectedUsersApiRequest
    >({
      query(arg) {
        const { workspaceId } = arg?.body;
        return {
          url: 'hub/orgs/api/whatsapp-config',
          method: 'GET',
          params: { sellerWorkSpaceId: workspaceId, id: arg?.params? },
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
  useUpdateWahaLinkQRCodeQuery
} = getConnectedUsersDataApi;
