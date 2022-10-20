import { sellerApi } from '../api';
import {
  DaybookDueByRouteRecordsRequest,
  DaybookDueByRouteRecordsResponse,
  DueTodayByCustomersRequest,
  DueTodayByCustomersResponse
} from './model';

export const daybookApi = sellerApi.injectEndpoints({
  endpoints: (builder) => ({
    getDueSellersByRoutes: builder.query<
      DaybookDueByRouteRecordsResponse,
      DaybookDueByRouteRecordsRequest
    >({
      query(params: DaybookDueByRouteRecordsRequest) {
        return {
          url: `https://integration.zonoapp.com/stage/reports/daybook/due-by-route`,
          method: 'GET',
          params: params
        };
      }
    }),
    getDueTodayByCustomers: builder.query<
      DueTodayByCustomersResponse[],
      DueTodayByCustomersRequest
    >({
      query(params: DueTodayByCustomersRequest) {
        return {
          url: `https://integration.zonoapp.com/stage/reports/daybook/due-today-by-customer`,
          method: 'GET',
          params: params
        };
      }
    })
  })
});

export const {
  useGetDueSellersByRoutesQuery,
  useLazyGetDueSellersByRoutesQuery,
  useGetDueTodayByCustomersQuery,
  useLazyGetDueTodayByCustomersQuery
} = daybookApi;
