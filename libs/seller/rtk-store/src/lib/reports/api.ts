import { ListInputItemOptions } from '../filter/model';
import { addListInputItems } from '../filter/slice';
import { Api } from '../api/root-api';
import {
  OtifAbsoluteOrdersDetailResponse,
  OtifDetailsRequest,
  OtifReceviedOrdersDetailResponse,
  OtifOrderFulfilmentDetailResponse,
  DailyOrdersReportRequest,
  DailyInvoicesReportRequest,
  DailyPaymentsReportRequest,
  DailyOrdersReportResponse,
  DailyPaymentsReportResponse,
  DailyInvoicesReportResponse,
  CustomersByOrderValueResponse,
  CustomersByOrderValueRequest,
  ProductsByQuantitySoldRequest,
  ProductsByQuantitySoldResponse,
  ReceivedOrdersReportRequest,
  RevenueReportRequest,
  RevenueReportResponse,
  ReceivedOrdersReportResponse,
  SalesLeaderboardRequest,
  SalesLeaderBoardResponse,
  RecentOrdersReportRequest,
  RecentOrdersReportResponse,
  RecentInvoicesReportRequest,
  RecentPaymentsReportRequest,
  RecentInvoicesReportResponse,
  RecentPaymentsReportResponse,
  ZoAiReportRequest,
  ZoAiReportResponse,
  CustomerCfaReportRequest,
  CustomerCfaReportResponse,
  ReportDownloadRequest,
  LedgerSummaryReportsRequest,
  LedgerSummaryReportsResponse,
  OrderSummaryReportDownloadReq,
  OrderDetailsReportResponse,
  OrderDetailsReportRequest,
  SalesLeaderboardReportResponse,
  SalesLeaderboardReportRequest,
  SalesLeaderboardReportDownloadRequest,
  InvoiceReportRequest,
  InvoiceReportResponse,
  CustomerReportDownloadRequest,
  ProductReportDownloadRequest,
  ProductPerformanceReportFilterRequest,
  salesTeamCheckinReportResponse,
  salesTeamCheckinReportRequest,
  PaymentsReportResponse,
  PaymentsReportRequest,
} from './model';
import { mapDataToInputItems } from '../filter';

export const reportsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    generateOtifAbsoluteOrdersReport: builder.mutation<
      OtifAbsoluteOrdersDetailResponse,
      OtifDetailsRequest
    >({
      query(arg) {
        const { workspaceId, ...otherParams } = arg;
        return {
          url: `dna-report/on-time-in-full/absolute-orders/${workspaceId}`,
          method: 'POST',
          body: otherParams,
        };
      },
    }),
    generateOtifRecivedOrdersReport: builder.mutation<
      OtifReceviedOrdersDetailResponse,
      OtifDetailsRequest
    >({
      query(arg) {
        const { workspaceId, ...otherParams } = arg;
        return {
          url: `on-time-in-full/received-orders/${workspaceId}`,
          method: 'POST',
          body: otherParams,
        };
      },
    }),
    generateOtifOrderFulfilmentReport: builder.mutation<
      OtifOrderFulfilmentDetailResponse,
      OtifDetailsRequest
    >({
      query(arg) {
        const { workspaceId, ...otherParams } = arg;
        return {
          url: `on-time-in-full/order-fulfilment/${workspaceId}`,
          method: 'POST',
          body: otherParams,
        };
      },
    }),

    revenueReport: builder.mutation<
      RevenueReportResponse,
      RevenueReportRequest
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/revenue-report',
          method: 'POST',
          body: arg,
        };
      },
    }),
    salesLeaderBoard: builder.mutation<
      SalesLeaderBoardResponse,
      SalesLeaderboardRequest
    >({
      query: (arg) => ({
        url: 'hub/reports/api/v2/sales-order-report/leader-board',
        method: 'POST',
        body: arg,
      }),
    }),
    receivedOrdersReport: builder.mutation<
      { data: ReceivedOrdersReportResponse[]; updatedAt: string },
      ReceivedOrdersReportRequest
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/received-orders',
          method: 'POST',
          body: arg,
        };
      },
      transformResponse: (response: {
        data: ReceivedOrdersReportResponse[];
        updatedAt: string;
      }) => {
        return {
          data: response?.data,
          updatedAt: response?.updatedAt,
        };
      },
    }),
    dailyOrdersReport: builder.mutation<
      DailyOrdersReportResponse,
      DailyOrdersReportRequest
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/orders-report',
          method: 'POST',
          body: arg,
        };
      },
    }),
    dailyPaymentsReport: builder.mutation<
      DailyPaymentsReportResponse,
      DailyPaymentsReportRequest
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/daily-payments-report',
          method: 'POST',
          body: arg,
        };
      },
    }),
    dailyInvoicesReport: builder.mutation<
      DailyInvoicesReportResponse,
      DailyInvoicesReportRequest
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/daily-invoice-report',
          method: 'POST',
          body: arg,
        };
      },
    }),
    topCustomersByOrderValue: builder.mutation<
      CustomersByOrderValueResponse,
      CustomersByOrderValueRequest
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/customer-performance-report',
          method: 'POST',
          body: arg,
        };
      },
    }),
    bottomCustomersByOrderValue: builder.mutation<
      CustomersByOrderValueResponse,
      CustomersByOrderValueRequest
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/customer-performance-report',
          method: 'POST',
          body: arg,
        };
      },
    }),
    topProductsByQuantitySold: builder.mutation<
      ProductsByQuantitySoldResponse,
      ProductsByQuantitySoldRequest
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/product-performance-report',
          method: 'POST',
          body: arg,
        };
      },
    }),
    bottomProductsByQuantitySold: builder.mutation<
      ProductsByQuantitySoldResponse,
      ProductsByQuantitySoldRequest
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/product-performance-report',
          method: 'POST',
          body: arg,
        };
      },
    }),
    zoaiReport: builder.mutation<ZoAiReportResponse, ZoAiReportRequest>({
      query(args) {
        return {
          url: '/hub/reports/api/v2/zoai-reports',
          method: 'POST',
          body: args,
        };
      },
    }),
    recentOrdersReport: builder.query<
      RecentOrdersReportResponse[],
      RecentOrdersReportRequest
    >({
      query(arg) {
        return {
          url: `/hub/reports/api/v2/recent-orders`,
          method: 'GET',
          params: arg,
        };
      },
    }),
    recentInvoiceReport: builder.query<
      RecentInvoicesReportResponse[],
      RecentInvoicesReportRequest
    >({
      query(arg) {
        return {
          url: `/hub/reports/api/v2/recent-invoices`,
          method: 'GET',
          params: arg,
        };
      },
    }),
    recentPaymentReport: builder.query<
      RecentPaymentsReportResponse[],
      RecentPaymentsReportRequest
    >({
      query(arg) {
        return {
          url: `/hub/reports/api/v2/recent-payments`,
          method: 'GET',
          params: arg,
        };
      },
    }),

    getPaymentReportApi: builder.mutation<
      PaymentsReportResponse,
      PaymentsReportRequest
    >({
      query(arg) {
        return {
          url: `/hub/reports/api/v2/recent-payments`,
          method: 'POST',
          params: arg,
        };
      },
    }),

    downloadCfaReports: builder.mutation<string, ReportDownloadRequest>({
      query(arg) {
        return {
          url: `/hub/reports/api/v2/customer-or-cfa-product-wise-order-report/download`,
          method: 'POST',
          body: arg,
          responseHandler: (response) => response.text(),
        };
      },
    }),
    customerCfaReport: builder.mutation<
      CustomerCfaReportResponse,
      CustomerCfaReportRequest
    >({
      query: (arg) => {
        const { dispatchFilters, ...otherFilters } = arg;
        return {
          url: '/hub/reports/api/v2/cfa-product-wise-order-grouping-report',
          method: 'POST',
          body: otherFilters,
        };
      },
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled.then((response) => {
          if (request.dispatchFilters) {
            const tags = [
              {
                id: '1',
                name: 'Morning',
              },
              {
                id: '2',
                name: 'Evening',
              },
            ];

            const cfas = response?.data?.fulfillments
              ?.map((x) => ({
                id: x?.cfaIds,
                name: x?.cfaName,
              }))
              ?.filter(
                (obj, index, self) =>
                  index === self.findIndex((o) => o.id === obj.id)
              );

            const customers = response?.data?.customers
              ?.map((x) => ({
                id: x?.customerId,
                name: x?.customerFirmName,
              }))
              ?.filter(
                (obj, index, self) =>
                  index === self.findIndex((o) => o.id === obj.id)
              );

            const cfaItems = mapDataToInputItems(cfas, 'id', 'name')?.filter(
              (x: any) => x.value
            );

            const customerItems = mapDataToInputItems(
              customers,
              'id',
              'name'
            )?.filter((x: any) => x.value);

            dispatch(
              addListInputItems({
                inputItems: cfaItems,
                key: ListInputItemOptions.cfaReports,
              })
            );
            dispatch(
              addListInputItems({
                inputItems: customerItems,
                key: ListInputItemOptions.cfaCustomers,
              })
            );

            const tagsItems = mapDataToInputItems(tags, 'id', 'name')?.filter(
              (x: any) => x.value
            );
            dispatch(
              addListInputItems({
                inputItems: tagsItems,
                key: ListInputItemOptions.tags,
              })
            );
          }
        });
      },
    }),
    ledgerSummaryReport: builder.mutation<
      LedgerSummaryReportsResponse,
      LedgerSummaryReportsRequest
    >({
      query(arg) {
        return {
          url: `/hub/reports/api/v2/ledger-summary-report`,
          method: 'POST',
          body: arg,
        };
      },
    }),

    orderDetailsReport: builder.mutation<
      OrderDetailsReportResponse,
      OrderDetailsReportRequest
    >({
      query(arg) {
        return {
          url: `/hub/reports/api/v2/order-details-report`,
          method: 'POST',
          body: arg,
        };
      },
    }),

    orderSummaryReportDownload: builder.mutation<
      any,
      OrderSummaryReportDownloadReq
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/order-details-report/download',
          method: 'POST',
          body: arg.body,
          responseHandler: (response) => response.blob(),
        };
      },
    }),

    salesLeaderboardReport: builder.mutation<
      SalesLeaderboardReportResponse,
      SalesLeaderboardReportRequest
    >({
      query(arg) {
        return {
          url: `/hub/reports/api/v2/sales-order-report/leader-board`,
          method: 'POST',
          body: arg,
        };
      },
    }),

    salesLeaderboardReportDownload: builder.mutation<
      any,
      SalesLeaderboardReportDownloadRequest
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/sales-order-report/leader-board/download',
          method: 'POST',
          body: arg,
          responseHandler: (response) => response.blob(),
        };
      },
    }),

    customerPerformanceReportDownload: builder.mutation<
      any,
      CustomerReportDownloadRequest
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/customer-performance-report/download',
          method: 'POST',
          body: arg,
          responseHandler: (response) => response.blob(),
        };
      },
    }),

    productPerformanceReportDownload: builder.mutation<
      any,
      ProductReportDownloadRequest
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/product-performance-report/download',
          method: 'POST',
          body: arg,
          responseHandler: (response) => response.blob(),
        };
      },
    }),

    invoiceReport: builder.mutation<
      InvoiceReportResponse,
      InvoiceReportRequest
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/recent-invoices',
          method: 'POST',
          body: arg,
        };
      },
    }),

    salesTeamCheckinReport: builder.mutation<
      salesTeamCheckinReportResponse,
      salesTeamCheckinReportRequest
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/salesmen-checkins-report',
          method: 'POST',
          body: arg,
        };
      },
    }),

    productPerformanceReportFilter: builder.mutation<
      any,
      ProductPerformanceReportFilterRequest
    >({
      query(arg) {
        return {
          url: '/hub/reports/api/v2/product-performance-report/filter',
          method: 'POST',
          body: arg?.body,
        };
      },
    }),
  }),
});

export const {
  useGenerateOtifAbsoluteOrdersReportMutation,
  useGenerateOtifRecivedOrdersReportMutation,
  useGenerateOtifOrderFulfilmentReportMutation,
  useSalesLeaderBoardMutation,
  useRevenueReportMutation,
  useReceivedOrdersReportMutation,
  useDailyOrdersReportMutation,
  useDailyPaymentsReportMutation,
  useDailyInvoicesReportMutation,
  useTopCustomersByOrderValueMutation,
  useBottomCustomersByOrderValueMutation,
  useTopProductsByQuantitySoldMutation,
  useBottomProductsByQuantitySoldMutation,
  useLazyRecentOrdersReportQuery,
  useLazyRecentInvoiceReportQuery,
  useLazyRecentPaymentReportQuery,
  useZoaiReportMutation,
  useCustomerCfaReportMutation,
  useDownloadCfaReportsMutation,
  useLedgerSummaryReportMutation,
  useOrderSummaryReportDownloadMutation,
  useOrderDetailsReportMutation,
  useSalesLeaderboardReportMutation,
  useSalesLeaderboardReportDownloadMutation,
  useCustomerPerformanceReportDownloadMutation,
  useProductPerformanceReportDownloadMutation,
  useInvoiceReportMutation,
  useProductPerformanceReportFilterMutation,
  useSalesTeamCheckinReportMutation,
  useGetPaymentReportApiMutation,
} = reportsApi;
