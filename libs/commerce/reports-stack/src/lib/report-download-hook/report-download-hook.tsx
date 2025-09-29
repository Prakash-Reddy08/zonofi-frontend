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
  useSalesLeaderClockinDownloadMutation,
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
  getConfigByTableKey,
  useDownloadDynamicSegmentsDetailsMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { ReportType } from '../../model';
import { useSearchParams } from 'react-router-dom';

interface IReportDownloadHookProps {
  reportType: ReportType;
  sortBy?: string;
  sortDirection?: string;
  pageNo?: number;
  pageSize?: number;
  totalRecords?: number;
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
  [ReportType.SALES_CLOCKIN_REPORT]: SiftScreenEnum.SALES_CLOCKIN_REPORT,
  [ReportType.SALES_TEAM_CHECKINS_REPORT]:
    SiftScreenEnum.SALES_TEAM_CHECKINS_REPORT,
  [ReportType.ORDER_REPORT]: SiftScreenEnum.ORDER_DETAILS_REPORT,
  [ReportType.INVOICE_REPORT]: SiftScreenEnum.INVOICE_REPORTS,
  [ReportType.PAYMENT_REPORT]: SiftScreenEnum.PAYMENTS_REPORT,
  [ReportType.CFA_ORDER_REPORT]: SiftScreenEnum.SUPPLY_TRACKER,
  [ReportType.ORDER_LINE_REPORT]: SiftScreenEnum.ORDER_LINE_SCREEN,
};

export function useReportDownloadHook({
  reportType,
  sortBy,
  sortDirection,
  pageNo,
  pageSize,
  totalRecords,
}: IReportDownloadHookProps): ReportDownloadHookReturnInterface {
  const [searchParams] = useSearchParams();
  const customerAnalysisReportColumnConfig = useAppSelector(
    getConfigByTableKey('customerPerformanceReport')
  );
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.REPORT)
  );
  const segmentId = searchParams.get('id') ?? '';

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

  const [salesClockReportDownload, salesClockReportDownloadResponse] =
    useSalesLeaderClockinDownloadMutation();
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

  const [
    dynamicSegmentsReportDetailsDownloadReq,
    dynamicSegmentsReportDetailsDownloadRes,
  ] = useDownloadDynamicSegmentsDetailsMutation();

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
      downloadXLSX(downloadCfaReportsResponse?.data, `order_Items_report`);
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
      salesClockReportDownloadResponse?.data &&
      salesClockReportDownloadResponse?.isSuccess
    ) {
      downloadXLSX(
        salesClockReportDownloadResponse?.data,
        'sales_clockIn_report'
      );
    }
  }, [salesClockReportDownloadResponse]);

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

  useEffect(() => {
    if (
      dynamicSegmentsReportDetailsDownloadRes?.isSuccess &&
      dynamicSegmentsReportDetailsDownloadRes?.data
    ) {
      downloadXLSX(
        dynamicSegmentsReportDetailsDownloadRes?.data,
        'dynamic_segments_report_details'
      );
    }
  }, [dynamicSegmentsReportDetailsDownloadRes]);

  const getFetchDownloadApi = () => {
    const commomParams = {
      startDate: moment(startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(endDate).format('YYYY-MM-DD').toString(),
      sellerWorkspaceId,
      format: 'xlsx',
      orderBy: [
        {
          column: sortBy || '',
          order: sortDirection || '',
        },
      ],
    };
    switch (reportType) {
      case ReportType.CFA_ORDER_REPORT:
        const cfaIds = appliedSiftFilters?.fulfillments;
        const supplyTrackerTags = appliedSiftFilters?.tags;
        const customers = appliedSiftFilters?.customer;
        supplyTrackerReportDownload({
          body: {
            ...commomParams,
            isSeller: false,
            filters: {
              slot: supplyTrackerTags,
              cfaIds: cfaIds,
              inviteIds: customers,
            },
          },
        });
        break;
      case ReportType.ORDER_LINE_REPORT:
        downloadCfaReports({
          ...commomParams,
          ...{
            filters: {
              cfaIds: appliedSiftFilters?.cfa ?? [],
              inviteIds: appliedSiftFilters?.customer ?? [],
            },
          },
        });
        break;
      case ReportType.ORDER_REPORT:
        const inviteIds = appliedSiftFilters?.customer;
        const cfa = appliedSiftFilters?.cfa;
        const tags = appliedSiftFilters?.tags;
        const salesmen = appliedSiftFilters?.salesmen;
        const productVariantIds = appliedSiftFilters?.productVariantIds;
        orderReportDownload({
          body: {
            ...commomParams,
            inviteIds: inviteIds,
            salesmenIds: salesmen,
            productVariantIds: productVariantIds,
            cfaIds: cfa,
            tags: tags,
          },
        });
        break;
      case ReportType.SALES_LEADERBOARD_REPORT:
        salesLeaderboardReportDownload({
          ...commomParams,
          pageNo: 1,
          pageSize: totalRecords,
          filters: [{ range: totalRecords ?? 20 }],
        });
        break;
      case ReportType.SALES_CLOCKIN_REPORT:
        salesClockReportDownload({
          ...commomParams,
          pageNo: 1,
          pageSize: totalRecords,
          filters: [{ range: totalRecords ?? 20 }],
        });
        break;
      case ReportType.CUSTOMER_PERFORMANCE_REPORT:
        const salesTeamMemberId = appliedSiftFilters?.salesTeamMemberId;
        const pincodes = appliedSiftFilters?.pincode;
        const districts = appliedSiftFilters?.district;
        const states = appliedSiftFilters?.state;
        const optionalFields = Object.entries(
          customerAnalysisReportColumnConfig || {}
        )
          .filter(([key, value]) => value.isVisible)
          .map(([key, val]) => val.name);
        customerPerformanceReportDownload({
          ...commomParams,
          filters: {
            district: districts,
            pinCode: pincodes,
            state: states,
            salesTeamMemberId: salesTeamMemberId,
          },
          optionalFields: optionalFields,
        });
        break;
      case ReportType.PRODUCT_PERFORMANCE_REPORT:
        const category = appliedSiftFilters?.category;
        const division = appliedSiftFilters?.division;
        productPerformanceReportDownload({
          ...commomParams,
          sortDirection: sortDirection ?? 'DESC',
          filters: {
            category,
            division,
          },
        });
        break;
      case ReportType.PAYMENT_REPORT:
        const customerIds = appliedSiftFilters?.customer;
        const paymentStatus = appliedSiftFilters?.paymentStatus;
        paymentsReportDownload({
          ...commomParams,
          searchKey: '',
          filters: {
            customerId: customerIds,
            status: paymentStatus,
          },
          orderBy: [],
        });
        break;
      case ReportType.INVOICE_REPORT:
        const invoiceStatus = appliedSiftFilters?.invoiceStatus;
        const customerId = appliedSiftFilters?.customer;
        const orderNumber = appliedSiftFilters?.refOrderNumber;
        const dueDate = appliedSiftFilters?.dueDate;
        const dispatchDate = appliedSiftFilters?.dispatchDate;
        invoicesReportDownload({
          ...commomParams,
          searchKey: '',
          filters: {
            invoiceStatus: invoiceStatus,
            customerId: customerId,
            orderNumber: orderNumber,
            dueDate: dueDate,
            dispatchDate: dispatchDate,
          },
        });
        break;

      case ReportType.SALES_TEAM_CHECKINS_REPORT:
        const customer = appliedSiftFilters?.customer;
        const teamMemberIds = appliedSiftFilters?.teamMemberIds;
        salesTeamCheckinReportDownload({
          ...commomParams,
          pageNo: 1,
          pageSize: totalRecords,
          filters: {
            customerIds: customer,
            teamMemberIds: teamMemberIds,
            range: totalRecords ?? 20,
          },
        });
        break;
      case ReportType.DYNAMIC_SEGMENTS_REPORTS:
        dynamicSegmentsReportDetailsDownloadReq({
          segmentId: segmentId,
          startDate: moment(startDate).format('YYYY-MM-DD').toString(),
          endDate: moment(endDate).format('YYYY-MM-DD').toString(),
          sellerWorkspaceId: sellerWorkspaceId,
          format: 'xlsx',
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
      customerPerformanceReportDownloadResponse?.isLoading ||
      salesClockReportDownloadResponse?.isLoading
    );
  }, [
    downloadCfaReportsResponse,
    OrderReportDownloadResponse,
    SalesLeaderboardReportDownloadResponse,
    customerPerformanceReportDownloadResponse,
    salesClockReportDownloadResponse,
  ]);

  return {
    getFetchDownloadApi,
    isDownloading,
  };
}
