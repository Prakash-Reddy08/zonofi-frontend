import { Api } from '../api';

import {
  GetBeatPlanByRouteResponse,
  GetBeatPlanByRouteRequest,
  GetBeatPlanByTeamMemberResponse,
  GetBeatPlanByTeamMemberRequest,
  GetBeatPlanByFilterResponse,
  GetBeatPlanByFilterRequest,
  CreateBeatPlanByRouteResponse,
  CreateBeatPlanByRouteRequest,
  CreateBeatPlanByCustomerResponse,
  CreateBeatPlanByCustomerRequest,
  DeleteBeatPlanResponse,
  DeleteBeatPlanRequest,
} from './model';

export const beatPlansApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getBeatPlanByRoute: builder.query<
      GetBeatPlanByRouteResponse,
      GetBeatPlanByRouteRequest
    >({
      query(arg) {
        const { routeId, ...params } = arg;
        return {
          url: `/hub/orgs/api/beat/calendar/route/${routeId}`,
          method: 'GET',
          params: params,
        };
      },
    }),

    getBeatPlanByTeamMember: builder.query<
      GetBeatPlanByTeamMemberResponse,
      GetBeatPlanByTeamMemberRequest
    >({
      query(arg) {
        const { teamMemberId, ...params } = arg;
        return {
          url: `/hub/orgs/api/beat/calendar/team-member/${teamMemberId}`,
          method: 'GET',
          params: params,
        };
      },
    }),

    getBeatPlanByFilter: builder.query<
      GetBeatPlanByFilterResponse,
      GetBeatPlanByFilterRequest
    >({
      query(arg) {
        return {
          url: `/hub/orgs/api/beat`,
          method: 'GET',
          params: arg,
        };
      },
    }),

    createBeatPlanByRoute: builder.mutation<
      CreateBeatPlanByRouteResponse,
      CreateBeatPlanByRouteRequest
    >({
      query(arg) {
        return {
          url: `/hub/orgs/api/beat`,
          method: 'POST',
          params: arg,
        };
      },
    }),

    createBeatPlanByCustomer: builder.mutation<
      CreateBeatPlanByCustomerResponse,
      CreateBeatPlanByCustomerRequest
    >({
      query(arg) {
        return {
          url: `/hub/orgs/api/beat`,
          method: 'POST',
          params: arg,
        };
      },
    }),

    deleteBeatPlan: builder.mutation<
      DeleteBeatPlanResponse,
      DeleteBeatPlanRequest
    >({
      query(arg) {
        const { id, ...params } = arg;
        return {
          url: `/hub/orgs/api/beat/${id}`,
          method: 'DELETE',
          params: params,
        };
      },
    }),
  }),
});

export const {
  useCreateBeatPlanByCustomerMutation,
  useCreateBeatPlanByRouteMutation,
  useLazyGetBeatPlanByFilterQuery,
  useLazyGetBeatPlanByRouteQuery,
  useLazyGetBeatPlanByTeamMemberQuery,
  useDeleteBeatPlanMutation,
} = beatPlansApi;
