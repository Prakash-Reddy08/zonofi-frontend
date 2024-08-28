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
          url: `reports/api/v1/scheduler/${workspaceId}`,
          method: 'POST',
          body: otherParams,
        };
      },
    }),

    getSchedulers: builder.query<SchedulersResponse[], SchedulersRequest>({
      query(arg) {
        const { workspaceId, reportId } = arg;
        return {
          url: `reports/api/v1/scheduler/${reportId}/${workspaceId}`,
          method: 'GET',
        };
      },
    }),
  }),
});

export const { useCreateSchedulerMutation, useLazyGetSchedulersQuery } =
  schedulersApi;
