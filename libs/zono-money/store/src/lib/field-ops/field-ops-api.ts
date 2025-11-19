import { zonoApi } from '../api';
import {
  FieldOpsCustomerListRequest,
  FieldOpsCustomerListResponse,
  GetGroupMembersRequest,
  GetGroupMembersResponse,
  GetScheduleRequest,
  GetTripSummaryRequest,
  GetTripSummaryResponse,
  RouteScheduleResponse,
} from './field-ops-model';

export const FieldOpsApi = zonoApi.injectEndpoints({
  endpoints: (builder) => ({
    getBeatPlanCustomerList: builder.query<
      FieldOpsCustomerListResponse,
      FieldOpsCustomerListRequest
    >({
      query: (args) => {
        return {
          url: `/hub/orgs/api/beat-plan/team/customers/${args.sellerWorkspaceId}`,
          method: 'GET',
          params: args,
          cache: 'no-cache',
        };
      },
    }),
    getRouteSchedule: builder.query<
      RouteScheduleResponse[],
      GetScheduleRequest
    >({
      query: (args) => ({
        url: `/hub/orgs/api/beat-plan/team/routes/${args.sellerWorkspaceId}`,
        method: 'GET',
        params: args,
        cache: 'no-cache',
      }),
    }),
    getGroupMembers: builder.query<
      GetGroupMembersResponse,
      GetGroupMembersRequest
    >({
      query(arg) {
        return {
          url: `/hub/orgs/api/customer-group/${arg?.groupId}/members`,
          method: 'GET',
          params: arg,
          cache: 'no-cache',
        };
      },
    }),
    getTripSummary: builder.query<
      GetTripSummaryResponse[],
      GetTripSummaryRequest
    >({
      query(arg) {
        return {
          url: '/hub/orgs/api/trip/upload-summary',
          method: 'GET',
          params: arg.params,
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useLazyGetBeatPlanCustomerListQuery,
  useLazyGetRouteScheduleQuery,
  useLazyGetGroupMembersQuery,
  useLazyGetTripSummaryQuery,
} = FieldOpsApi;
