import { zonoApi } from '../api';
import {
  FieldOpsCustomerListRequest,
  FieldOpsCustomerListResponse,
  GetScheduleRequest,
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
  }),
  overrideExisting: true,
});

export const {
  useLazyGetBeatPlanCustomerListQuery,
  useLazyGetRouteScheduleQuery,
} = FieldOpsApi;
