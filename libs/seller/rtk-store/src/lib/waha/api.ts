import { Api } from '../api/root-api';

import {
  GetConnectedUsersApiRequest,
  GetConnectedUsersApiResponse,
  CreateLinkApiRequest,
  CreateLinkApiResponse,
  UpdateWahaLinkQRCodeResponse,
  UpdateWahaLinkQRCodeRequest,
  UpdateWahaQRCodeResponse,
  UpdateWahaQRCodeRequest,
  DeleteUserEntryResponse,
  DeleteUserEntryRequest,
  makeWabaAsDefaultResponse,
  makeWabaAsDefaultRequest,
  DisconnectWahaResponse,
  DisconnectWahaRequest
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
    updateWahaQRCode: builder.query<
      UpdateWahaQRCodeResponse,
      UpdateWahaQRCodeRequest
    >({
      query(arg) {
        return {
          url: '/hub/orgs/api/whatsapp-config/waha-qr',
          method: 'GET',
          params: arg,
        };
      },
    }),
    deleteUserEntry: builder.mutation<
      DeleteUserEntryResponse,
      DeleteUserEntryRequest
    >({
      query(arg) {
        return {
          url: '/hub/orgs/api/whatsapp-config',
          method: 'DELETE',
          params: arg,
        };
      },
    }),

    makeWabaAsDefault: builder.mutation<
      makeWabaAsDefaultResponse,
      makeWabaAsDefaultRequest
    >({
      query(arg) {
        const { sellerWorkspaceId, ...body } = arg;
        return {
          url: '/hub/orgs/api/whatsapp-config',
          method: 'PUT',
          params: { sellerWorkspaceId },
          body: body,
        };
      },
    }),

    disconnectWaha: builder.mutation<
     DisconnectWahaResponse,
     DisconnectWahaRequest
    >({
      query(arg) {
        return {
          url: '/hub/orgs/api/whatsapp-config/disconnect',
          method: 'POST',
          params: arg,
        };
      },
    }),
    
  }),
});

export const {
  useLazyGetConnectedUsersDataApiQuery,
  useCreateLinkUserApiMutation,
  useLazyUpdateWahaLinkQRCodeQuery,
  useLazyUpdateWahaQRCodeQuery,
  useDeleteUserEntryMutation,
  useDisconnectWahaMutation,
  useMakeWabaAsDefaultMutation
} = getConnectedUsersDataApi;
