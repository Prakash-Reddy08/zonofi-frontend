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
      query(arg) {
        const { workspaceId, ...otherParams } = arg;
        return {
          url: `hub/reports/api/v1/scheduler/${workspaceId}`,
          method: 'POST',
          body: otherParams,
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
