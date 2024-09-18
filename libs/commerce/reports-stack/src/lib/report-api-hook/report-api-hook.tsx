import * as React from 'react';
import {
  useCustomerCfaReportMutation,
  useOrderDetailsReportMutation,
  reportApiReqObject,
  getConfigByTableKey,
  useAppSelector,
  ColumnConfig,
  useSalesLeaderboardReportMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, TogglePopUp, globalStyles } from '@zonofi/shared';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';
import { ReportType } from '../../model';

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
}

interface IReportsAPIHookProps {
  reportType: ReportType;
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

  const getReportApiRequest = () => {
    switch (reportType) {
      case ReportType.CFA_ORDER_REPORT:
      case ReportType.CUSTOMER_ORDER_REPORT:
        return {
          reportApi: reportReq as (val: reportApiReqObject) => void,
          reportSearchApi: reportSearchReq as (val: reportApiReqObject) => void,
          reportEnterApi: reportEnterhReq as (val: reportApiReqObject) => void,
        };
      case ReportType.ORDER_REPORT:
        return {
          reportApi: orderReportReq as unknown as (
            val: reportApiReqObject
          ) => void,
          reportSearchApi: orderReportSearchReq as unknown as (
            val: reportApiReqObject
          ) => void,
          reportEnterApi: orderReportEnterReq as unknown as (
            val: reportApiReqObject
          ) => void,
        };
      case ReportType.SALES_LEADERBOARD_REPORT:
        return {
          reportApi: salesLeaderboardReq as unknown as (
            val: reportApiReqObject
          ) => void,
          reportSearchApi: salesLeaderboardSearchReq as unknown as (
            val: reportApiReqObject
          ) => void,
          reportEnterApi: salesLeaderboardEnterReq as unknown as (
            val: reportApiReqObject
          ) => void,
        };
      default:
        return undefined;
    }
  };
;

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
      default:
        return cfaOrderReportColumnConfig;
    }
  };

  const getReportApiResponse = () => {
    switch (reportType) {
      case ReportType.CFA_ORDER_REPORT:
      case ReportType.CUSTOMER_ORDER_REPORT:
        return {
          reportSearchData: reportSearchResponse?.data?.data ?? [],
          reportEnterData: reportEnterResponse?.data?.data ?? [],
          reportsData: reportResponse?.data?.data ?? [],
        };
      case ReportType.ORDER_REPORT:
        return {
          reportSearchData: orderReportSearchResponse?.data?.data ?? [],
          reportEnterData: orderReportEnterResponse?.data?.data ?? [],
          reportsData: orderReportResponse?.data?.data ?? [],
        };
      case ReportType.SALES_LEADERBOARD_REPORT:
        return {
          reportSearchData: salesLeaderboardSearchResponse?.data?.data ?? [],
          reportEnterData: salesLeaderboardEnterResponse?.data?.data ?? [],
          reportsData: salesLeaderboardResponse?.data?.data ?? [],
        };
      default:
        return {
          reportSearchData: [],
          reportEnterData: [],
          reportsData: [],
        };
    }
  };

  const getReportIsFetching = () => {
    switch (reportType) {
      case ReportType.CFA_ORDER_REPORT:
      case ReportType.CUSTOMER_ORDER_REPORT:
        return {
          isSearchLoading: reportSearchResponse?.isLoading,
          isEnterLoading: reportEnterResponse?.isLoading,
          isDataLoading: reportResponse?.isLoading,
        };
      case ReportType.ORDER_REPORT:
        return {
          isSearchLoading: orderReportSearchResponse?.isLoading,
          isEnterLoading: orderReportEnterResponse?.isLoading,
          isDataLoading: orderReportResponse?.isLoading,
        };
      case ReportType.SALES_LEADERBOARD_REPORT:
        return {
          isSearchLoading: salesLeaderboardSearchResponse?.isLoading,
          isEnterLoading: salesLeaderboardEnterResponse?.isLoading,
          isDataLoading: salesLeaderboardResponse?.isLoading,
        };
      default:
        return {
          isSearchLoading: false,
          isEnterLoading: false,
          isDataLoading: false,
        };
    }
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
      case ReportType.SALES_LEADERBOARD_REPORT:
        return {
          startRecord: salesLeaderboardResponse?.data?.startRecord ?? 0,
          endRecord: salesLeaderboardResponse?.data?.endRecord ?? 20,
          totalRecords: salesLeaderboardResponse?.data?.totalRecords ?? 0,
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
            value: (
              <div
                style={{
                  ...globalStyles.flexRowAlCenter,
                  ...globalStyles.displayFlex,
                }}
              >
                <div
                  style={{
                    ...theme.fontConfig.semiBold,
                    ...globalStyles.font20,
                  }}
                >
                  {getCalculatedAmount(
                    reportResponse?.data?.totalOrderValue
                      ? reportResponse?.data?.totalOrderValue?.toString()
                      : '0'
                  )}
                </div>
                <TogglePopUp
                  heading={'Total Orders Amount'}
                  value={
                    getFormattedAmount(reportResponse?.data?.totalOrderValue) ??
                    '0'
                  }
                />
              </div>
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
            title: 'Total Order Quantity',
            value: orderReportResponse?.data?.totalOrderValue ?? 0,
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
            value: Number(salesLeaderboardResponse?.data?.totalOrderValue) ?? 0,
          },
          {
            title: 'Total Payments Collected',
            value:
              Number(salesLeaderboardResponse?.data?.totalPaymentCollected) ??
              0,
          },
        ];      case ReportType.CUSTOMER_PERFORMANCE_REPORT:
        return [
          {
            title: 'Total Orders',
            value: 1000,
            percentage: 0,
          },
          {
            title: 'Total Order Value',
            value: 1000,
            percentage: 0,
          },
          {
            title: 'Total Invoices',
            value: 1000,
            percentage: 0,
          },
          {
            title: 'Total Invoices Value',
            value: 1000,
            percentage: 0,
          },
          {
            title: 'Total Outstanding',
            value: 1000,
            percentage: 0,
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
      default:
        return [];
    }
  };

  const reportApiRequest = getReportApiRequest();
  const reportData = getReportApiResponse();
  const isReportFetching = getReportIsFetching();
  const pagination = getReportPagination();
  const onEnterPagination = getReportEnterPagination();
  const lastUpdatedAt = getLastUpdatedAt();
  const reportId = getReportId();
  const summaryData = getSummaryData();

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
  };
}
