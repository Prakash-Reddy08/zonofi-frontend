import { Api } from '../api';
import {
  CustomerFunnelResponse,
  CustomerFunnelRequest,
  CustomerFunnelGroupsRequest,
  CustomerFunnelGroupsResponse,
  UpdateCustomerFunnelGroupRequest,
  UpdateCustomerFunnelGroupResponse,
  GetAvailableGroupsResponse,
  GetAvailableGroupsRequest,
  InitalizeFunnelsRequest,
  GetFunnelGroupMembersResponse,
  GetFunnelGroupMembersRequest,
  UpdateNewFunnelResponse,
  UpdateNewFunnelRequest,
  DeleteFunnelRequest,
  GetMetaConversationalDetailsRequest,
  GetMetaConversationalDetailsResponse,
  UpdateMetaConversationalDetailsRequest,
  GetQueryTypesResponse,
  GetQueryTypesRequest,
  GetConversationTypesResponse,
  GetConversationTypesRequest,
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
    getCustomerFunnelGroups: builder.mutation<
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
      UpdateCustomerFunnelGroupResponse,
      UpdateCustomerFunnelGroupRequest
    >({
      query(arg) {
        return {
          url: `/hub/orgs/api/workspaces/${arg.params.sellerWorkspaceId}/funnels`,
          method: 'PUT',
          params: arg.params,
          body: arg.body,
        };
      },
    }),
    getAvailableGroups: builder.query<
      GetAvailableGroupsResponse,
      GetAvailableGroupsRequest
    >({
      query(arg) {
        return {
          url: `/hub/orgs/api/workspaces/${arg.params.sellerWorkspaceId}/funnels/${arg.funnelId}/available-groups`,
          method: 'GET',
          params: arg.params,
        };
      },
    }),
    initialzeFunnel: builder.mutation<any, InitalizeFunnelsRequest>({
      query(arg) {
        return {
          url: `/hub/orgs/api/workspaces/${arg.params.sellerWorkspaceId}/funnels/initialize`,
          method: 'POST',
          params: arg.params,
        };
      },
    }),
    getFunnelGroupMembers: builder.mutation<
      GetFunnelGroupMembersResponse,
      GetFunnelGroupMembersRequest
    >({
      query(arg) {
        return {
          url: `hub/orgs/api/customer-group/conversations/${arg.groupId}`,
          method: 'POST',
          params: arg.params,
          body: arg.body,
        };
      },
    }),
    updateFunnel: builder.mutation<
      UpdateNewFunnelResponse,
      UpdateNewFunnelRequest
    >({
      query(arg) {
        return {
          url: `/hub/orgs/api/workspaces/${arg.params.sellerWorkspaceId}/funnels`,
          method: 'POST',
          params: arg.params,
          body: arg.body,
        };
      },
    }),
    deleteFunnel: builder.mutation<any, DeleteFunnelRequest>({
      query(arg) {
        return {
          url: `/hub/orgs/api/workspaces/${arg.params.sellerWorkspaceId}/funnels/${arg.funnelId}`,
          method: 'DELETE',
          params: arg.params,
        };
      },
    }),
    getMetaConversationalDetails: builder.query<
      GetMetaConversationalDetailsResponse,
      GetMetaConversationalDetailsRequest
    >({
      query(arg) {
        return {
          url: `/hub/orgs/api/ad-setup/${arg.params.sellerWorkspaceId}/META`,
          method: 'GET',
          params: arg.params,
        };
      },
    }),
    updateMetaConversationalDetails: builder.mutation<
      any,
      UpdateMetaConversationalDetailsRequest
    >({
      query(arg) {
        return {
          url: `/hub/orgs/api/ad-setup/${arg.params.sellerWorkspaceId}`,
          method: 'POST',
          params: arg.params,
          body: arg.body,
        };
      },
    }),
    getQueryTypes: builder.query<GetQueryTypesResponse, GetQueryTypesRequest>({
      query(args) {
        return {
          url: `/hub/communication-v2/api/conversation-threads/query-types/${args.params.sellerWorkspaceId}`,
          method: 'GET',
          params: args.params,
        };
      },
    }),
    getConversationType: builder.query<
      GetConversationTypesResponse,
      GetConversationTypesRequest
    >({
      query(args) {
        return {
          url: `/hub/communication-v2/api/conversation-threads/${args.params.sellerWorkspaceId}`,
          method: 'GET',
          params: args.params,
        };
      },
    }),
  }),
});

export const {
  useLazyGetCustomerFunnelsQuery,
  useGetCustomerFunnelGroupsMutation,
  useUpdateCustomerFunnelGroupMutation,
  useLazyGetAvailableGroupsQuery,
  // useLazyGetFunnelGroupCustomerConversationsQuery,
  useInitialzeFunnelMutation,
  useGetFunnelGroupMembersMutation,
  useUpdateFunnelMutation,
  useDeleteFunnelMutation,
  useLazyGetMetaConversationalDetailsQuery,
  useUpdateMetaConversationalDetailsMutation,
  useLazyGetQueryTypesQuery,
  useLazyGetConversationTypeQuery,
} = growDashboardApi;
