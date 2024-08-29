import { Api } from '../api/root-api';

import {
  CreateSchedulerResponse,
  CreateSchedulerRequest,
  SchedulersResponse,
  SchedulersRequest,
} from './model';

export const schedulersApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createScheduler: builder.mutation<
      CreateSchedulerResponse,
      CreateSchedulerRequest
    >({
      query(args) {
        return {
          url: `hub/reports/api/v1/scheduler/${args?.workspaceId}`,
          method: 'POST',
          body: args,
        };
      },
    }),

    getSchedulers: builder.query<SchedulersResponse[], SchedulersRequest>({
      query(arg) {
        const { reportId, ...otherParams } = arg;
        return {
          url: `hub/reports/api/v1/scheduler/details/${reportId}}`,
          params: otherParams,
          method: 'GET',
        };
      },
    }),

  }),
});

export const { useCreateSchedulerMutation, useLazyGetSchedulersQuery } =
  schedulersApi;
