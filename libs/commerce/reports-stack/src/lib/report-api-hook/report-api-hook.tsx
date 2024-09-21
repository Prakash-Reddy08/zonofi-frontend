import * as React from 'react';
import {
  useCustomerCfaReportMutation,
  useOrderDetailsReportMutation,
  reportApiReqObject,
  getConfigByTableKey,
  useAppSelector,
  ColumnConfig,
  useSalesLeaderboardReportMutation,
  useTopCustomersByOrderValueMutation,
  useInvoiceReportMutation,
} from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  TogglePopUp,
  colors,
  globalStyles,
} from '@zonofi/shared';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';
import { ReportType } from '../../model';
import { MutationTrigger } from '@reduxjs/toolkit/dist/query/react/buildHooks';
import { reportSummaryCurrencyValue } from '../report-summary-currency-value/report-summary-currency-value';

interface SummaryData {
  title: string;
  value: number | JSX.Element;
  percentage?: number;
}

interface ReportApiHookReturnInterface {
  reportApiRequest?: {
    reportApi: (req: reportApiReqObject) => void;
    reportSearchApi: (req: reportApiReqObject) => void;
    reportEnterApi: (req: reportApiReqObject) => void;
  };
  reportData: {
    reportSearchData: any;
    reportEnterData: any;
    reportsData: any;
  };
  isReportFetching: {
    isSearchLoading: boolean;
    isEnterLoading: boolean;
    isDataLoading: boolean;
  };
  pagination?: {
    startRecord: number;
    endRecord: number;
    totalRecords: number;
  };
  onEnterPagination?: {
    startRecord: number;
    endRecord: number;
    totalRecords: number;
  };
  lastUpdatedAt: string;
  reportId?: string;
  summaryData: SummaryData[];
  reportColumnConfig?: Record<any, ColumnConfig>;
  summaryFooterData: {
    title: string;
    value: any;
    color?: string;
  }[];
}

interface IReportsAPIHookProps {
  reportType: ReportType;
}

interface ReportApiFunctions {
  reportApi: (req: reportApiReqObject) => void;
  reportSearchApi: (req: reportApiReqObject) => void;
  reportEnterApi: (req: reportApiReqObject) => void;
}

export function useReportsApiHook(
  props: IReportsAPIHookProps
): ReportApiHookReturnInterface {
  const { theme } = React.useContext(ThemeContext);
  const { reportType } = props;
  const [reportReq, reportResponse] = useCustomerCfaReportMutation();
  const [reportSearchReq, reportSearchResponse] =
    useCustomerCfaReportMutation();
  const [reportEnterhReq, reportEnterResponse] = useCustomerCfaReportMutation();

  const [orderReportReq, orderReportResponse] = useOrderDetailsReportMutation();
  const [orderReportSearchReq, orderReportSearchResponse] =
    useOrderDetailsReportMutation();
  const [orderReportEnterReq, orderReportEnterResponse] =
    useOrderDetailsReportMutation();
  const [salesLeaderboardReq, salesLeaderboardResponse] =
    useSalesLeaderboardReportMutation();
  const [salesLeaderboardSearchReq, salesLeaderboardSearchResponse] =
    useSalesLeaderboardReportMutation();
  const [salesLeaderboardEnterReq, salesLeaderboardEnterResponse] =
    useSalesLeaderboardReportMutation();

  const [customerPerformanceReportReq, customerPerformanceReportResponse] =
    useTopCustomersByOrderValueMutation();
  const [
    customerPerformanceReportSearchReq,
    customerPerformanceReportSearchResponse,
  ] = useTopCustomersByOrderValueMutation();
  const [
    customerPerformanceReportEnterReq,
    customerPerformanceReportEnterResponse,
  ] = useTopCustomersByOrderValueMutation();

  const [invoiceReportReq, invoiceReportResponse] = useInvoiceReportMutation();
  const [invoiceSearchReportReq, invoiceSearchReportResponse] =
    useInvoiceReportMutation();
  const [invoiceEnterhReportReq, invoiceEnterReportResponse] =
    useInvoiceReportMutation();

  function createReportApiWrapper(
    apiHook: MutationTrigger<any>
  ): (req: reportApiReqObject) => void {
    return (req: reportApiReqObject) => {
      // Call the API hook with the appropriate request structure
      apiHook(req);
    };
  }

  const convertToNumber = (val: string | undefined) => {
    if (Number(val)) {
      return Number(val);
    }
    return 0;
  };

  const getApiResponseData = (
    searchResponse: any,
    enterResponse: any,
    response: any
  ) => ({
    reportSearchData: searchResponse?.data?.data ?? [],
    reportEnterData: enterResponse?.data?.data ?? [],
    reportsData: response?.data?.data ?? [],
  });

  const cfaCustomerReports: ReportApiFunctions = {
    reportApi: reportReq,
    reportSearchApi: reportSearchReq,
    reportEnterApi: reportEnterhReq,
  };

  const reportApiRequestObj: Record<ReportType, ReportApiFunctions> = {
    [ReportType.CFA_ORDER_REPORT]: {
      ...cfaCustomerReports,
    },
    [ReportType.CUSTOMER_ORDER_REPORT]: {
      ...cfaCustomerReports,
    },
    [ReportType.ORDER_REPORT]: {
      reportApi: orderReportReq,
      reportSearchApi: orderReportSearchReq,
      reportEnterApi: orderReportEnterReq,
    },
    [ReportType.SALES_LEADERBOARD_REPORT]: {
      reportApi: createReportApiWrapper(salesLeaderboardReq),
      reportSearchApi: createReportApiWrapper(salesLeaderboardSearchReq),
      reportEnterApi: createReportApiWrapper(salesLeaderboardEnterReq),
    },
    [ReportType.CUSTOMER_PERFORMANCE_REPORT]: {
      reportApi: createReportApiWrapper(customerPerformanceReportReq),
      reportSearchApi: createReportApiWrapper(
        customerPerformanceReportSearchReq
      ),
      reportEnterApi: createReportApiWrapper(customerPerformanceReportEnterReq),
    },
    [ReportType.PRODUCT_PERFORMANCE_REPORT]: {
      ...cfaCustomerReports,
    },
    [ReportType.INVOICE_REPORT]: {
      reportApi: createReportApiWrapper(invoiceReportReq),
      reportSearchApi: createReportApiWrapper(invoiceSearchReportReq),
      reportEnterApi: createReportApiWrapper(invoiceEnterhReportReq),
    },
  };

  const cfaOrderReportColumnConfig = useAppSelector(
    getConfigByTableKey('cfaOrderReport')
  );

  const orderReportColumnConfig = useAppSelector(
    getConfigByTableKey('orderDetailsReport')
  );

  const salesLeaderboardColumnConfig = useAppSelector(
    getConfigByTableKey('salesLeaderboardReport')
  );

  const customerPerformanceReportColumnConfig = useAppSelector(
    getConfigByTableKey('customerPerformanceReport')
  );

  const invoiceReportColumnConfig = useAppSelector(
    getConfigByTableKey('invoiceReport')
  );

  const getColumnConfig = () => {
    switch (reportType) {
      case ReportType.CFA_ORDER_REPORT:
      case ReportType.CUSTOMER_ORDER_REPORT:
        return cfaOrderReportColumnConfig;
      case ReportType.ORDER_REPORT:
        return orderReportColumnConfig;
      case ReportType.CUSTOMER_PERFORMANCE_REPORT:
        return customerPerformanceReportColumnConfig;
      case ReportType.SALES_LEADERBOARD_REPORT:
        return salesLeaderboardColumnConfig;
      case ReportType.INVOICE_REPORT:
        return invoiceReportColumnConfig;
      default:
        return cfaOrderReportColumnConfig;
    }
  };

  const reportApiResponseObj = {
    [ReportType.CFA_ORDER_REPORT]: getApiResponseData(
      reportSearchResponse,
      reportEnterResponse,
      reportResponse
    ),
    [ReportType.CUSTOMER_ORDER_REPORT]: getApiResponseData(
      reportSearchResponse,
      reportEnterResponse,
      reportResponse
    ),
    [ReportType.ORDER_REPORT]: getApiResponseData(
      orderReportSearchResponse,
      orderReportEnterResponse,
      orderReportResponse
    ),
    [ReportType.SALES_LEADERBOARD_REPORT]: getApiResponseData(
      salesLeaderboardSearchResponse,
      salesLeaderboardEnterResponse,
      salesLeaderboardResponse
    ),
    [ReportType.CUSTOMER_PERFORMANCE_REPORT]: getApiResponseData(
      customerPerformanceReportSearchResponse,
      customerPerformanceReportEnterResponse,
      customerPerformanceReportResponse
    ),
    [ReportType.PRODUCT_PERFORMANCE_REPORT]: getApiResponseData(
      reportSearchResponse,
      reportEnterResponse,
      reportResponse
    ),
    [ReportType.INVOICE_REPORT]: getApiResponseData(
      invoiceSearchReportResponse,
      invoiceEnterReportResponse,
      invoiceReportResponse
    ),
  };

  const getReportIsFetching = {
    [ReportType.CFA_ORDER_REPORT]: {
      isSearchLoading: reportSearchResponse?.isLoading,
      isEnterLoading: reportEnterResponse?.isLoading,
      isDataLoading: reportResponse?.isLoading,
    },
    [ReportType.CUSTOMER_ORDER_REPORT]: {
      isSearchLoading: reportSearchResponse?.isLoading,
      isEnterLoading: reportEnterResponse?.isLoading,
      isDataLoading: reportResponse?.isLoading,
    },
    [ReportType.ORDER_REPORT]: {
      isSearchLoading: orderReportSearchResponse?.isLoading,
      isEnterLoading: orderReportEnterResponse?.isLoading,
      isDataLoading: orderReportResponse?.isLoading,
    },
    [ReportType.CUSTOMER_PERFORMANCE_REPORT]: {
      isSearchLoading: customerPerformanceReportSearchResponse?.isLoading,
      isEnterLoading: customerPerformanceReportEnterResponse?.isLoading,
      isDataLoading: customerPerformanceReportResponse?.isLoading,
    },
    [ReportType.SALES_LEADERBOARD_REPORT]: {
      isSearchLoading: salesLeaderboardSearchResponse?.isLoading,
      isEnterLoading: salesLeaderboardEnterResponse?.isLoading,
      isDataLoading: salesLeaderboardResponse?.isLoading,
    },
    [ReportType.INVOICE_REPORT]: {
      isSearchLoading: invoiceSearchReportResponse?.isLoading,
      isEnterLoading: invoiceEnterReportResponse?.isLoading,
      isDataLoading: invoiceReportResponse?.isLoading,
    },
    [ReportType.PRODUCT_PERFORMANCE_REPORT]: {
      isSearchLoading: false,
      isEnterLoading: false,
      isDataLoading: false,
    },
  };

  const getReportPagination = () => {
    switch (reportType) {
      case ReportType.CFA_ORDER_REPORT:
      case ReportType.CUSTOMER_ORDER_REPORT:
        return {
          startRecord: reportResponse?.data?.startRecord ?? 0,
          endRecord: reportResponse?.data?.endRecord ?? 20,
          totalRecords: reportResponse?.data?.totalRecords ?? 0,
        };
      case ReportType.ORDER_REPORT:
        return {
          startRecord: orderReportResponse?.data?.startRecord ?? 0,
          endRecord: orderReportResponse?.data?.endRecord ?? 20,
          totalRecords: orderReportResponse?.data?.totalRecords ?? 0,
        };
      case ReportType.CUSTOMER_PERFORMANCE_REPORT:
        return {
          startRecord:
            customerPerformanceReportResponse?.data?.startRecord ?? 0,
          endRecord: customerPerformanceReportResponse?.data?.endRecord ?? 20,
          totalRecords:
            customerPerformanceReportResponse?.data?.totalRecords ?? 0,
        };
      case ReportType.SALES_LEADERBOARD_REPORT:
        return {
          startRecord: salesLeaderboardResponse?.data?.startRecord ?? 0,
          endRecord: salesLeaderboardResponse?.data?.endRecord ?? 20,
          totalRecords: salesLeaderboardResponse?.data?.totalRecords ?? 0,
        };
      case ReportType.INVOICE_REPORT:
        return {
          startRecord: invoiceReportResponse.data?.startRecord ?? 0,
          endRecord: invoiceReportResponse?.data?.endRecord ?? 20,
          totalRecords: invoiceReportResponse?.data?.totalRecords ?? 0,
        };
      default:
        return undefined;
    }
  };

  const getReportEnterPagination = () => {
    switch (reportType) {
      case ReportType.CFA_ORDER_REPORT:
      case ReportType.CUSTOMER_ORDER_REPORT:
        return {
          startRecord: reportEnterResponse?.data?.startRecord ?? 0,
          endRecord: reportEnterResponse?.data?.endRecord ?? 20,
          totalRecords: reportEnterResponse?.data?.totalRecords ?? 0,
        };
      case ReportType.ORDER_REPORT:
        return {
          startRecord: orderReportEnterResponse.data?.startRecord ?? 0,
          endRecord: orderReportEnterResponse.data?.endRecord ?? 20,
          totalRecords: orderReportEnterResponse.data?.totalRecords ?? 0,
        };
      case ReportType.SALES_LEADERBOARD_REPORT:
        return {
          startRecord: salesLeaderboardEnterResponse?.data?.startRecord ?? 0,
          endRecord: salesLeaderboardEnterResponse?.data?.endRecord ?? 20,
          totalRecords: salesLeaderboardEnterResponse?.data?.totalRecords ?? 0,
        };
      case ReportType.INVOICE_REPORT:
        return {
          startRecord: invoiceEnterReportResponse?.data?.startRecord ?? 0,
          endRecord: invoiceEnterReportResponse?.data?.endRecord ?? 20,
          totalRecords: invoiceEnterReportResponse?.data?.totalRecords ?? 0,
        };
      default:
        return undefined;
    }
  };

  const getLastUpdatedAt = () => {
    switch (reportType) {
      case ReportType.CFA_ORDER_REPORT:
      case ReportType.CUSTOMER_ORDER_REPORT:
        return reportResponse?.data?.lastUpdatedAt ?? '';
      case ReportType.ORDER_REPORT:
        return orderReportResponse?.data?.lastUpdatedAt ?? '';
      case ReportType.CUSTOMER_PERFORMANCE_REPORT:
        return customerPerformanceReportResponse?.data?.updatedAt ?? '';
      case ReportType.SALES_LEADERBOARD_REPORT:
        return salesLeaderboardResponse?.data?.updatedAt ?? '';
      default:
        return '';
    }
  };

  const getReportId = () => {
    switch (reportType) {
      case ReportType.CFA_ORDER_REPORT:
      case ReportType.CUSTOMER_ORDER_REPORT:
        return reportResponse?.data?.reportId;
      case ReportType.ORDER_REPORT:
        return orderReportResponse?.data?.reportId;
      default:
        return '';
    }
  };

  const getSummaryData = () => {
    switch (reportType) {
      case ReportType.CFA_ORDER_REPORT:
      case ReportType.CUSTOMER_ORDER_REPORT:
        return [
          reportType === ReportType.CFA_ORDER_REPORT
            ? {
                title: 'Total CFAs',
                value: reportResponse?.data?.totalCfas ?? 0,
                percentage: reportResponse?.data?.percentCfaIncrease ?? 0,
              }
            : {
                title: 'Total Customers',
                value: reportResponse?.data?.totalCustomers ?? 0,
                percentage: reportResponse?.data?.percentCustomersIncrease ?? 0,
              },
          {
            title: 'Total SKUs',
            value: reportResponse?.data?.totalSku ?? 0,
            percentage: reportResponse?.data?.percentSkuIncrease ?? 0,
          },
          {
            title: 'Total Orders',
            value: reportResponse?.data?.totalOrderCount ?? 0,
            percentage:
              reportResponse?.data?.percentTotalOrderValueIncrease ?? 0,
          },
          {
            title: 'Total Order Quantity',
            value: reportResponse?.data?.totalQuantity ?? 0,
            percentage: reportResponse?.data?.percentTotalQuantityIncrease ?? 0,
          },
          {
            title: 'Total Orders Amount',
            value: reportSummaryCurrencyValue(
              reportResponse?.data?.totalOrderValue
                ? Number(reportResponse?.data?.totalOrderValue) / 100
                : 0,
              'Total Orders Amount'
            ),
            percentage:
              reportResponse?.data?.percentTotalOrderValueIncrease ?? 0,
          },
        ];
      case ReportType.ORDER_REPORT:
        return [
          {
            title: 'Total SKUs',
            value: orderReportResponse?.data?.totalSkus ?? 0,
          },
          {
            title: 'Total CFAs',
            value: orderReportResponse?.data?.totalCfas ?? 0,
          },
          {
            title: 'Total Customers',
            value: orderReportResponse?.data?.totalCustomers ?? 0,
          },
          {
            title: 'Total Orders',
            value: orderReportResponse?.data?.totalOrders ?? 0,
          },
          {
            title: 'Total Order Value',
            value: reportSummaryCurrencyValue(
              orderReportResponse?.data?.totalOrderValue
                ? Number(orderReportResponse?.data?.totalOrderValue) / 100
                : 0,
              'Total Order Value'
            ),
          },
        ];
      case ReportType.SALES_LEADERBOARD_REPORT:
        return [
          {
            title: 'Total Salespersons',
            value:
              Number(salesLeaderboardResponse?.data?.totalSalesPersons) ?? 0,
          },
          {
            title: 'Total Customers',
            value: Number(salesLeaderboardResponse?.data?.totalCustomers) ?? 0,
          },
          {
            title: 'Total Orders',
            value: Number(salesLeaderboardResponse?.data?.totalOrders) ?? 0,
          },
          {
            title: 'Total Order Value',
            value: reportSummaryCurrencyValue(
              salesLeaderboardResponse?.data?.totalOrderValue
                ? Number(salesLeaderboardResponse?.data?.totalOrderValue) / 100
                : 0,
              'Total Order Value'
            ),
          },
          {
            title: 'Total Payments Collected',
            value:
              Number(salesLeaderboardResponse?.data?.totalPaymentCollected) ??
              0,
          },
        ];
      case ReportType.CUSTOMER_PERFORMANCE_REPORT:
        return [
          {
            title: 'Total Orders',
            value:
              convertToNumber(
                customerPerformanceReportResponse?.data?.totalNumberOfOrders
              ) ?? 0,
          },
          {
            title: 'Total Order Value',
            value: reportSummaryCurrencyValue(
              customerPerformanceReportResponse?.data?.totalOrderValue
                ? Number(
                    customerPerformanceReportResponse?.data?.totalOrderValue
                  ) / 100
                : 0,
              'Total Order Amount'
            ),
          },
          {
            title: 'Total Invoices',
            value:
              convertToNumber(
                customerPerformanceReportResponse?.data?.totalNumberOfInvoices
              ) ?? 0,
          },
          {
            title: 'Total Invoices Value',
            value: reportSummaryCurrencyValue(
              customerPerformanceReportResponse?.data?.totalInvoiceValue
                ? Number(
                    customerPerformanceReportResponse?.data?.totalInvoiceValue
                  ) / 100
                : 0,
              'Total Invoices Value'
            ),
          },
          {
            title: 'Total Outstanding',
            value: reportSummaryCurrencyValue(
              customerPerformanceReportResponse?.data?.totalOutStanding
                ? Number(
                    customerPerformanceReportResponse?.data?.totalOutStanding
                  ) / 100
                : 0,
              'Total Outstanding'
            ),
          },
        ];
      case ReportType.PRODUCT_PERFORMANCE_REPORT:
        return [
          {
            title: 'Total SKUs',
            value: 1000,
            percentage: 0,
          },
          {
            title: 'Total Orders',
            value: 1000,
            percentage: 0,
          },
          {
            title: 'Total Quantity Sold',
            value: 1000,
            percentage: 0,
          },
          {
            title: 'Total Sales Value',
            value: 1000,
            percentage: 0,
          },
          {
            title: 'Avg Selling Price (ASP)',
            value: 1000,
            percentage: 0,
          },
        ];

      case ReportType.INVOICE_REPORT:
        return [
          {
            title: 'Total Invoices Issued',
            value: invoiceReportResponse?.data?.totalInvoicesIssued ?? 0,
          },
          {
            title: 'Total Invoice Value',
            value: reportSummaryCurrencyValue(
              invoiceReportResponse?.data?.totalInvoiceValue
                ? Number(invoiceReportResponse?.data?.totalInvoiceValue) / 100
                : 0,
              'Total Invoice Value'
            ),
          },
          {
            title: 'Number of Paid Invoices',
            value: invoiceReportResponse?.data?.numberOfPaidInvoices ?? 0,
          },
          {
            title: 'Number of Unpaid Invoices',
            value: invoiceReportResponse?.data?.numberOfUnpaidInvoices ?? 0,
          },
          {
            title: 'Total Outstanding Amount',
            value: reportSummaryCurrencyValue(
              invoiceReportResponse?.data?.totalOutstandingAmount
                ? Number(invoiceReportResponse?.data?.totalOutstandingAmount) /
                    100
                : 0,
              'Total Outstanding Amount'
            ),
          },
        ];
      default:
        return [];
    }
  };

  const getFooterSummaryData = () => {
    switch (reportType) {
      case ReportType.SALES_LEADERBOARD_REPORT:
        return [
          {
            title: 'Total Payments Collected by UPI',
            value:
              Number(
                salesLeaderboardResponse?.data?.totalPaymentCollectedByUpi
              ) ?? 0,
          },
          {
            title: 'Total Payments Collected by Cash',
            value:
              Number(
                salesLeaderboardResponse?.data?.totalPaymentCollectedByCash
              ) ?? 0,
          },
          {
            title: 'Total Payments Collected by Cheque',
            value:
              Number(
                salesLeaderboardResponse?.data?.totalPaymentCollectedByCheque
              ) ?? 0,
          },
          {
            title: 'Total Order Value',
            value: getFormattedAmount(
              salesLeaderboardResponse?.data?.totalOrderValue
                ? Number(salesLeaderboardResponse?.data?.totalOrderValue) / 100
                : 0
            ),
            color: colors.middleGreen.color,
          },
        ];
      case ReportType.CUSTOMER_PERFORMANCE_REPORT:
        return [
          {
            title: 'Total Pending Invoices',
            value:
              customerPerformanceReportResponse?.data?.totalPendingInvoices ??
              0,
          },
          {
            title: 'Total Pending Invoices Value',
            value: getFormattedAmount(
              customerPerformanceReportResponse?.data?.totalPendingInvoicesValue
                ? Number(
                    customerPerformanceReportResponse?.data
                      ?.totalPendingInvoicesValue
                  ) / 100
                : 0
            ),
          },
          {
            title: 'Total Outstanding',
            value:
              customerPerformanceReportResponse?.data?.totalOutStanding ?? 0,
          },
        ];
      case ReportType.INVOICE_REPORT:
        return [
          {
            title: 'Total Amount Paid',
            value: getFormattedAmount(
              invoiceReportResponse?.data?.totalAmountPaid
                ? Number(invoiceReportResponse?.data?.totalAmountPaid) / 100
                : 0
            ),
            color: colors.middleGreen.color,
          },
          {
            title: 'Total Number of SKUs Across All Orders',
            value:
              invoiceReportResponse?.data?.totalNumberOfSKUsAcrossAllOrders ??
              0,
          },
          {
            title: 'Total Overdue Invoices',
            value: invoiceReportResponse?.data?.totalOverdueInvoices ?? 0,
          },
          {
            title: 'Average Invoice Value',
            value: getFormattedAmount(
              invoiceReportResponse?.data?.averageInvoiceValue
                ? Number(invoiceReportResponse?.data?.averageInvoiceValue) / 100
                : 0
            ),
            color: theme.status.neutral,
          },
        ];
      default:
        return [];
    }
  };

  const reportApiRequest = reportApiRequestObj[reportType];
  const reportData = reportApiResponseObj[reportType];
  const isReportFetching = getReportIsFetching[reportType];
  const pagination = getReportPagination();
  const onEnterPagination = getReportEnterPagination();
  const lastUpdatedAt = getLastUpdatedAt();
  const reportId = getReportId();
  const summaryData = getSummaryData();
  const summaryFooterData = getFooterSummaryData();
  const reportColumnConfig = getColumnConfig();

  return {
    reportApiRequest,
    reportData,
    isReportFetching,
    pagination,
    onEnterPagination,
    lastUpdatedAt,
    reportId,
    summaryData,
    reportColumnConfig,
    summaryFooterData,
  };
}
