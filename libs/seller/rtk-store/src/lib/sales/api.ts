import { Api } from '../api';
import {
  CustomerByOrderValueReq,
  CustomerByOrderValueRes,
  OrdersPlacedBySalesmanRes,
  OrdersPlacedbySalesmanReq,
  SalesLeaderBoardReq,
  SalesLeaderBoardRes,
  SalesOrdersReportReq,
  SalesOrdersReportRes,
} from '.';

export const salesApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getCustomersByOrderValue: builder.mutation<
      CustomerByOrderValueRes,
      CustomerByOrderValueReq
    >({
      query: (arg) => ({
        url: 'hub/reports/api/v1/order-report/customers/by-order-value',
        method: 'POST',
        body: arg,
      }),
    }),
    getSalesLeaderBoard: builder.mutation<
      SalesLeaderBoardRes,
      SalesLeaderBoardReq
    >({
      query: (arg) => ({
        url: 'hub/reports/api/v1/sales-order-report/leader-board',
        method: 'POST',
        body: arg,
      }),
    }),
    getOrdersPlacedBySalesMan: builder.mutation<
      OrdersPlacedBySalesmanRes,
      OrdersPlacedbySalesmanReq
    >({
      query: (arg) => ({
        url: 'hub/reports/api/v1/sales-order-report/orders/placed',
        method: 'POST',
        body: arg,
      }),
    }),
    getSalesOrdersReport: builder.mutation<
      SalesOrdersReportRes,
      SalesOrdersReportReq
    >({
      query: (arg) => ({
        url: 'hub/reports/api/v1/sales-order-report/customers/orders',
        method: 'POST',
        body: arg,
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetCustomersByOrderValueMutation,
  useGetSalesLeaderBoardMutation,
  useGetOrdersPlacedBySalesManMutation,
  useGetSalesOrdersReportMutation,
} = salesApi;
