/* eslint-disable @nrwl/nx/enforce-module-boundaries */
import { getConfigValue } from '@zonofi/shared';
import { Api } from '../api';
import {
  DaybookDueByRouteRecordsRequest,
  DaybookDueByRouteRecordsResponse,
  DaybookSummaryRequest,
  DaybookSummaryResponse,
  DueTodayByCustomersRequest,
  DueTodayByCustomersResponse,
} from './model';

export const daybookApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getDueSellersByRoutes: builder.query<
      DaybookDueByRouteRecordsResponse,
      DaybookDueByRouteRecordsRequest
    >({
      query(params: DaybookDueByRouteRecordsRequest) {
        return {
          url: `${getConfigValue(
            'API_ENDPOINT_INTEGRATION'
          )}reports/daybook/due-by-route`,
          method: 'GET',
          params: params,
        };
      },
    }),
    getDueTodayByCustomers: builder.query<
      DueTodayByCustomersResponse[],
      DueTodayByCustomersRequest
    >({
      query(params: DueTodayByCustomersRequest) {
        return {
          url: `${getConfigValue(
            'API_ENDPOINT_INTEGRATION'
          )}reports/daybook/due-today-by-customer`,
          method: 'GET',
          params: params,
        };
      },
    }),
    getDaybookSummary: builder.query<
      DaybookSummaryResponse,
      { workspaceId: string; daybookSummaryRequest: DaybookSummaryRequest }
    >({
      query(args) {
        const { workspaceId, daybookSummaryRequest } = args;
        return {
          url: `invoiceservice/invoices/aggregated/${workspaceId}`,
          method: 'GET',
          params: daybookSummaryRequest,
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetDueSellersByRoutesQuery,
  useLazyGetDueSellersByRoutesQuery,
  useGetDueTodayByCustomersQuery,
  useLazyGetDueTodayByCustomersQuery,
  useLazyGetDaybookSummaryQuery,
} = daybookApi;
