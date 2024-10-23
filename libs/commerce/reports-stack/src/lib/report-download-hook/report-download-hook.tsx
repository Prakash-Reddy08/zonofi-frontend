import { useEffect, useMemo } from 'react';
import {
  ListInputItemOptions,
  getPrincipalWorkspaceDetails,
  getSelectedFilterIds,
  useAppSelector,
  useDownloadCfaReportsMutation,
  useGetLoggedInUserType,
  useOrderSummaryReportDownloadMutation,
  getAppliedFilters,
  useSalesLeaderboardReportDownloadMutation,
  useCustomerPerformanceReportDownloadMutation,
  useProductPerformanceReportDownloadMutation,
  getEpochRangeWithScreen,
  EpochScreenType,
  usePaymentsReportDownloadMutation,
  useInvoicesReportDownloadMutation,
  useSalesTeamCheckinDownloadMutation,
  useSupplyTrackerReportDownloadMutation,
  getAppliedFiltersByScreen,
  SiftScreenEnum,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { ReportType } from '../../model';

interface IReportDownloadHookProps {
  reportType: ReportType;
  sortBy?: string;
  sortDirection?: string;
  pageSize?: number;
}

interface ReportDownloadHookReturnInterface {
  getFetchDownloadApi: () => void;
  isDownloading: boolean;
}

const reportTypeToSiftScreenMap: Record<string, SiftScreenEnum> = {
  [ReportType.CUSTOMER_PERFORMANCE_REPORT]:
    SiftScreenEnum.CUSTOMER_PERFORMANCE_REPORTS,
  [ReportType.PRODUCT_PERFORMANCE_REPORT]:
    SiftScreenEnum.PRODUCT_PERFORMANCE_REPORTS,
  [ReportType.SALES_LEADERBOARD_REPORT]:
    SiftScreenEnum.SALES_LEADERBOARD_REPORT,
  [ReportType.SALES_TEAM_CHECKINS_REPORT]:
    SiftScreenEnum.SALES_TEAM_CHECKINS_REPORT,
  [ReportType.ORDER_REPORT]: SiftScreenEnum.ORDER_DETAILS_REPORT,
  [ReportType.INVOICE_REPORT]: SiftScreenEnum.INVOICE_REPORTS,
  [ReportType.PAYMENT_REPORT]: SiftScreenEnum.PAYMENTS_REPORT,
  [ReportType.CFA_ORDER_REPORT]: SiftScreenEnum.SUPPLY_TRACKER,
};

export function useReportDownloadHook({
  reportType,
  sortBy,
  sortDirection,
  pageSize,
}: IReportDownloadHookProps): ReportDownloadHookReturnInterface {
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.REPORT)
  );

  const loggedInUserType = useGetLoggedInUserType();
  const sellerWorkspaceId = useAppSelector(
    getPrincipalWorkspaceDetails
  ).sellerId;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(reportTypeToSiftScreenMap[reportType])
  );
  const getSelectedIds = (key: string) =>
    getSelectedFilterIds(appliedFilters, key);

  const [downloadCfaReports, downloadCfaReportsResponse] =
    useDownloadCfaReportsMutation();
  const [orderReportDownload, OrderReportDownloadResponse] =
    useOrderSummaryReportDownloadMutation();
  const [
    salesLeaderboardReportDownload,
    SalesLeaderboardReportDownloadResponse,
  ] = useSalesLeaderboardReportDownloadMutation();
  const [
    customerPerformanceReportDownload,
    customerPerformanceReportDownloadResponse,
  ] = useCustomerPerformanceReportDownloadMutation();
  const [
    productPerformanceReportDownload,
    productPerformanceReportDownloadResponse,
  ] = useProductPerformanceReportDownloadMutation();

  const [paymentsReportDownload, paymentsReportDownloadResponse] =
    usePaymentsReportDownloadMutation();

  const [invoicesReportDownload, invoicesReportDownloadResponse] =
    useInvoicesReportDownloadMutation();

  const [supplyTrackerReportDownload, supplyTrackerReportDownloadResponse] =
    useSupplyTrackerReportDownloadMutation();

  const [
    salesTeamCheckinReportDownload,
    salesTeamCheckinReportDownloadResponse,
  ] = useSalesTeamCheckinDownloadMutation();

  const downlaodCsv = (data: string, fileName: string) => {
    const blob = new Blob([data], {
      type: 'text/csv',
    });
    const filename = `${fileName}_report_from_${moment(startDate).format(
      'DD-MM-YYYY'
    )}_to_${moment(endDate).format('DD-MM-YYYY')}.csv`;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const downloadPdf = (data: any, name: string) => {
    const url = window.URL.createObjectURL(new Blob([data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `${name}_from_${moment(startDate).format('DD-MM-YYYY')}_to_${moment(
        endDate
      ).format('DD-MM-YYYY')}.pdf`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const downloadXLSX = (data: any, name: string) => {
    const url = window.URL.createObjectURL(new Blob([data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `${name}_from_${moment(startDate).format('DD-MM-YYYY')}_to_${moment(
        endDate
      ).format('DD-MM-YYYY')}.xlsx`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  useEffect(() => {
    if (downloadCfaReportsResponse?.status === 'fulfilled') {
      downlaodCsv(
        downloadCfaReportsResponse?.data,
        `${loggedInUserType === 'principal' ? 'cfa' : 'customer'}_sales_order`
      );
    }
  }, [downloadCfaReportsResponse]);

  useEffect(() => {
    if (
      OrderReportDownloadResponse?.data &&
      OrderReportDownloadResponse?.isSuccess
    ) {
      downloadXLSX(OrderReportDownloadResponse?.data, 'order_report');
    }
  }, [OrderReportDownloadResponse]);

  useEffect(() => {
    if (
      SalesLeaderboardReportDownloadResponse?.data &&
      SalesLeaderboardReportDownloadResponse?.isSuccess
    ) {
      downloadXLSX(
        SalesLeaderboardReportDownloadResponse?.data,
        'sales_leaderboard_report'
      );
    }
  }, [SalesLeaderboardReportDownloadResponse]);

  useEffect(() => {
    if (
      customerPerformanceReportDownloadResponse?.data &&
      customerPerformanceReportDownloadResponse?.isSuccess
    ) {
      downloadXLSX(
        customerPerformanceReportDownloadResponse?.data,
        'customer_performance_report'
      );
    }
  }, [customerPerformanceReportDownloadResponse]);

  useEffect(() => {
    if (
      productPerformanceReportDownloadResponse?.data &&
      productPerformanceReportDownloadResponse?.isSuccess
    ) {
      downloadXLSX(
        productPerformanceReportDownloadResponse?.data,
        'product_performance_report'
      );
    }
  }, [productPerformanceReportDownloadResponse]);

  useEffect(() => {
    if (
      paymentsReportDownloadResponse?.data &&
      paymentsReportDownloadResponse?.isSuccess
    ) {
      downloadXLSX(
        paymentsReportDownloadResponse?.data,
        'recent_payments_report'
      );
    }
  }, [paymentsReportDownloadResponse]);

  useEffect(() => {
    if (
      invoicesReportDownloadResponse?.data &&
      invoicesReportDownloadResponse?.isSuccess
    ) {
      downloadXLSX(
        invoicesReportDownloadResponse?.data,
        'recent_invoices_report'
      );
    }
  }, [invoicesReportDownloadResponse]);

  useEffect(() => {
    if (
      supplyTrackerReportDownloadResponse?.data &&
      supplyTrackerReportDownloadResponse?.isSuccess
    ) {
      downloadXLSX(
        supplyTrackerReportDownloadResponse?.data,
        'supply_tracker_report'
      );
    }
  }, [supplyTrackerReportDownloadResponse]);

  useEffect(() => {
    if (
      salesTeamCheckinReportDownloadResponse?.data &&
      salesTeamCheckinReportDownloadResponse?.isSuccess
    ) {
      downloadXLSX(
        salesTeamCheckinReportDownloadResponse?.data,
        'sales_team_checkin_report'
      );
    }
  }, [salesTeamCheckinReportDownloadResponse]);

  const getFetchDownloadApi = () => {
    const commomParams = {
      startDate: moment(startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(endDate).format('YYYY-MM-DD').toString(),
      sellerWorkspaceId,
      format: 'xlsx',
    };
    switch (reportType) {
      case ReportType.CFA_ORDER_REPORT:
        supplyTrackerReportDownload({
          body: {
            ...commomParams,
            isSeller: false,
            pageSize: pageSize || 20,
            pageNumber: 1,
          },
        });
        break;
      case ReportType.CUSTOMER_ORDER_REPORT:
        downloadCfaReports({
          ...commomParams,
          ...(loggedInUserType === 'principal'
            ? {
                cfaIds: getSelectedIds(ListInputItemOptions.cfaReports) ?? [],
              }
            : {
                inviteIds:
                  getSelectedIds(ListInputItemOptions.cfaCustomers) ?? [],
              }),
        });
        break;
      case ReportType.ORDER_REPORT:
        orderReportDownload({
          body: {
            ...commomParams,
          },
        });
        break;
      case ReportType.SALES_LEADERBOARD_REPORT:
        salesLeaderboardReportDownload({
          ...commomParams,
          // orderBy: [
          //   {
          //     column: sortBy,
          //     order: sortDirection,
          //   },
          // ],
          filters: [{ range: pageSize ?? 20 }],
          pageSize: 20,
          pageNo: 1,
        });
        break;
      case ReportType.CUSTOMER_PERFORMANCE_REPORT:
        const salesTeamMemberId = appliedSiftFilters?.salesTeamMemberId;
        const pincodes = appliedSiftFilters?.pincode;
        const districts = appliedSiftFilters?.district;
        const states = appliedSiftFilters?.state;
        customerPerformanceReportDownload({
          ...commomParams,
          filters: {
            district: districts,
            pinCode: pincodes,
            state: states,
            salesTeamMemberId: salesTeamMemberId,
          },
        });
        break;
      case ReportType.PRODUCT_PERFORMANCE_REPORT:
        productPerformanceReportDownload({
          ...commomParams,
          sortDirection: sortDirection ?? 'DESC',
          pageNo: 1,
          pageSize: 20,
          filters: {},
        });
        break;
      case ReportType.PAYMENT_REPORT:
        paymentsReportDownload({
          ...commomParams,
          searchKey: '',
          pageNo: 1,
          pageSize: pageSize ?? 20,
          filters: {},
          orderBy: [],
        });
        break;
      case ReportType.INVOICE_REPORT:
        invoicesReportDownload({
          ...commomParams,
          searchKey: '',
          pageNo: 1,
          pageSize: pageSize ?? 20,
          filters: {},
          orderBy: [],
        });
        break;

      case ReportType.SALES_TEAM_CHECKINS_REPORT:
        salesTeamCheckinReportDownload({
          ...commomParams,
          filters: [{ range: pageSize ?? 20 }],
          pageSize: 20,
          pageNo: 1,
        });
        break;

      default:
        break;
    }
  };

  const isDownloading = useMemo(() => {
    return (
      downloadCfaReportsResponse?.isLoading ||
      OrderReportDownloadResponse?.isLoading ||
      SalesLeaderboardReportDownloadResponse?.isLoading ||
      customerPerformanceReportDownloadResponse?.isLoading
    );
  }, [
    downloadCfaReportsResponse,
    OrderReportDownloadResponse,
    SalesLeaderboardReportDownloadResponse,
    customerPerformanceReportDownloadResponse,
  ]);

  return {
    getFetchDownloadApi,
    isDownloading,
  };
}
