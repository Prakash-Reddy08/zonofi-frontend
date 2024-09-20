import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  DateSelectionRange,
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
} from '@zonofi/seller-rtk-store';
import {
  CFAReportsDateSelectionOptionsArray,
  DateFilter,
} from '@zonofi/shared';
import moment from 'moment';
import { ReportType } from '../../model';

interface IReportDownloadHookProps {
  reportType: ReportType;
  dateSelectionRange: DateSelectionRange;
  sortBy?: string;
  sortDirection?: string;
  pageSize?: number;
}
interface ReportDownloadHookReturnInterface {
  popup: boolean;
  setPopup: React.Dispatch<React.SetStateAction<boolean>>;
  onOpenWeekDropDown: () => void;
  onOpenWeekList: (data: SelectedDate) => void;
  getFetchDownloadApi: () => void;
  popupRef: any;
  openWeekList: boolean;
  setOpenWeekList: React.Dispatch<React.SetStateAction<boolean>>;
  selectedDate: SelectedDate;
  isDownloading: boolean;
}

interface SelectedDate {
  label: DateFilter;
  dateTime: {
    startDate: Date;
    endDate: Date;
  };
}

export function useReportDownloadHook(
  props: IReportDownloadHookProps
): ReportDownloadHookReturnInterface {
  const { reportType, dateSelectionRange, sortBy, sortDirection, pageSize } =
    props;
  const [openWeekList, setOpenWeekList] = useState(false);
  const loggedInUserType = useGetLoggedInUserType();
  const sellerWorkspaceId = useAppSelector(
    getPrincipalWorkspaceDetails
  ).sellerId;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key: string) =>
    getSelectedFilterIds(appliedFilters, key);
  const popupRef = useRef() as any;
  const [popup, setPopup] = useState(false);

  const [selectedDate, setSelectedDate] = useState<SelectedDate>(
    CFAReportsDateSelectionOptionsArray?.[3]
  );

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

  const downlaodCsv = (data: string, fileName: string) => {
    const blob = new Blob([data], {
      type: 'text/csv',
    });
    const filename = `${fileName}_report_from_${moment(
      dateSelectionRange.dateSelectionRange.startDate
    ).format('DD-MM-YYYY')}_to_${moment(
      dateSelectionRange.dateSelectionRange.endDate
    ).format('DD-MM-YYYY')}.csv`;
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
      `${name}_from_${moment(
        dateSelectionRange.dateSelectionRange.startDate
      ).format('DD-MM-YYYY')}_to_${moment(
        dateSelectionRange.dateSelectionRange.endDate
      ).format('DD-MM-YYYY')}.pdf`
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
      downloadPdf(OrderReportDownloadResponse?.data, 'order_report');
    }
  }, [OrderReportDownloadResponse]);

  useEffect(() => {
    if (
      SalesLeaderboardReportDownloadResponse?.data &&
      SalesLeaderboardReportDownloadResponse?.isSuccess
    ) {
      downloadPdf(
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
      downloadPdf(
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
      downloadPdf(
        productPerformanceReportDownloadResponse?.data,
        'product_performance_report'
      );
    }
  }, [productPerformanceReportDownloadResponse]);

  const getFetchDownloadApi = () => {
    const commomParams = {
      startDate: moment(dateSelectionRange?.dateSelectionRange?.startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(dateSelectionRange?.dateSelectionRange?.endDate)
        .format('YYYY-MM-DD')
        .toString(),
      sellerWorkspaceId,
    };
    switch (reportType) {
      case ReportType.CFA_ORDER_REPORT:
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
          orderBy: [
            {
              column: sortBy,
              order: sortDirection,
            },
          ],
          filters: [{ range: pageSize }],
        });
        break;
      case ReportType.CUSTOMER_PERFORMANCE_REPORT:
        customerPerformanceReportDownload({
          ...commomParams,
        });
        break;
      case ReportType.PRODUCT_PERFORMANCE_REPORT:
        productPerformanceReportDownload({
          ...commomParams,
        });
        break;
      default:
        break;
    }
  };

  useEffect(() => {
    if (!(DateFilter.CUSTOM_DATE === selectedDate.label)) {
      dateSelectionRange.setDateSelectionRange(selectedDate.dateTime);
    }
  }, [selectedDate]);

  const onOpenWeekDropDown = () => {
    setOpenWeekList(!openWeekList);
    if (selectedDate.label === DateFilter.CUSTOM_DATE) {
      setSelectedDate(CFAReportsDateSelectionOptionsArray[3]);
    }
  };

  const onOpenWeekList = (data: SelectedDate) => {
    setSelectedDate(data);
    //@ts-ignore
    if (data?.label !== DateFilter.CUSTOM_DATE) {
      popupRef.current?.close();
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
    popup,
    setPopup,
    popupRef,
    onOpenWeekDropDown,
    onOpenWeekList,
    getFetchDownloadApi,
    openWeekList,
    setOpenWeekList,
    selectedDate,
    isDownloading,
  };
}
