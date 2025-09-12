import { Api } from '../api';
import {
  CustomerFunnelResponse,
  CustomerFunnelRequest,
  CustomerFunnelGroupsRequest,
  CustomerFunnelGroupsResponse,
  UpdateCustomerFunnelGroupRequest,
  FunnelGroupCustomerConversationsResponse,
  FunnelGroupCustomerConversationsRequest,
} from './model';

export const growDashboardApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getCustomerFunnels: builder.query<
      CustomerFunnelResponse,
      CustomerFunnelRequest
    >({
      query(arg) {
        const { sellerWorkspaceId } = arg;
        return {
          url: `/hub/orgs/api/workspaces/${sellerWorkspaceId}/funnels`,
          method: 'GET',
          params: arg,
        };
      },
    }),
    getCustomerFunnelGroups: builder.query<
      CustomerFunnelGroupsResponse,
      CustomerFunnelGroupsRequest
    >({
      query(arg) {
        return {
          url: `/hub/orgs/api/workspaces/${arg.sellerWorkspaceId}/funnels/groups`,
          method: 'GET',
          params: arg.params,
        };
      },
    }),
    // getFunnelGroupCustomerConversations: builder.query<
    //   FunnelGroupCustomerConversationsResponse,
    //   FunnelGroupCustomerConversationsRequest
    // >({
    //   query(arg) {
    //     return {
    //       url: `/api/v1/workspaces/${arg.sellerWorkspaceId}/conversations`,
    //       method: 'GET',
    //       params: arg.params,
    //     };
    //   },
    // }),
    updateCustomerFunnelGroup: builder.mutation<
      any,
      UpdateCustomerFunnelGroupRequest
    >({
      query(arg) {
        return {
          url: `/hub/orgs/api/customer-funnel/${arg.funnelId}/groups`,
          method: 'POST',
          params: arg.params,
          body: arg.body,
        };
      },
    }),
  }),
});

export const {
  useLazyGetCustomerFunnelsQuery,
  useLazyGetCustomerFunnelGroupsQuery,
  useUpdateCustomerFunnelGroupMutation,
  // useLazyGetFunnelGroupCustomerConversationsQuery,
} = growDashboardApi;
