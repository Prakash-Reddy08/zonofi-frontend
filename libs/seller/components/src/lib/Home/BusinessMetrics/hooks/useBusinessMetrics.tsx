import React, { useEffect, useMemo } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  BusinessMetricsEnum,
  useBusinessSummaryReportMutation,
  DashboardFilterTypeEnum,
  DashboardAppliedFilter,
} from '@zonofi/seller-rtk-store';
import { SelectedDateRange } from '@zonofi/shared';
import moment from 'moment';
import { useFilters } from '../../CompanyHome/hooks/useFilters';

interface BusinessMetricsHookProps {
  selectedDate: SelectedDateRange;
  compare: boolean;
}

export const useBusinessMetrics = ({
  selectedDate,
  compare,
}: BusinessMetricsHookProps) => {
  const [fetchTotalRevenue, fetchTotalRevenueResponse] =
    useBusinessSummaryReportMutation();
  const [fetchNoOfInvoicesSent, noOfInvoicesSentResponse] =
    useBusinessSummaryReportMutation();
  const [fetchTotalInvoicesAmountAPI, totalInvoicesAmountResponse] =
    useBusinessSummaryReportMutation();
  const [fetchTotalOutstanding, totalOutstandingResponse] =
    useBusinessSummaryReportMutation();
  const [fetchTotalPaymentsReceived, totalPaymentsReceivedResponse] =
    useBusinessSummaryReportMutation();

  const workspaceId = useAppSelector(getWorkspaceId);
  const dateRange = useMemo(() => selectedDate?.range(), [selectedDate]);

  const fetchBusinessReportApi = (
    fetchBusinessReport,
    reportType: BusinessMetricsEnum,
    appliedFiltersData: DashboardAppliedFilter[]
  ) => {
    let filteredData = {};
    appliedFiltersData
      ?.filter((x) => x?.options?.length > 0)
      ?.forEach((y) => {
        filteredData = {
          ...filteredData,
          [y?.name]: y?.options?.map((x) => x?.id),
        };
      });

    fetchBusinessReport({
      startDate: moment(selectedDate?.range().startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(selectedDate?.range().endDate)
        .format('YYYY-MM-DD')
        .toString(),
      sellerWorkspaceId: workspaceId,
      compare: compare,
      report: reportType,
      filters: {
        ...filteredData,
      },
    });
  };

  const fetchBusinessReports = (
    appliedFiltersData: DashboardAppliedFilter[]
  ) => {
    fetchBusinessReportApi(
      fetchTotalRevenue,
      BusinessMetricsEnum.TOTAL_REVENUE,
      appliedFiltersData
    );
    fetchBusinessReportApi(
      fetchNoOfInvoicesSent,
      BusinessMetricsEnum.NO_OF_INVOICES_SENT,
      appliedFiltersData
    );
    fetchBusinessReportApi(
      fetchTotalInvoicesAmountAPI,
      BusinessMetricsEnum.TOTAL_INVOICE_AMOUNT,
      appliedFiltersData
    );
    fetchBusinessReportApi(
      fetchTotalOutstanding,
      BusinessMetricsEnum.TOTAL_OUTSTANDING,
      appliedFiltersData
    );
    fetchBusinessReportApi(
      fetchTotalPaymentsReceived,
      BusinessMetricsEnum.TOTAL_PAYMENTS_RECEIVED,
      appliedFiltersData
    );
  };

  const {
    appliedFiltersData,
    fetchDashboardFiltersApi,
    dashboardFiltersData,
    updateDashboardFiltersApi,
    filtersEdit,
    setFiltersEdit,
    setAppliedFiltersData,
    isListLoading,
  } = useFilters({
    filterType: DashboardFilterTypeEnum.BUSINESS_SUMMARY,
    fetchBusinessReports,
  });

  const onToggleFilter = () => {
    if (appliedFiltersData?.length === 0) {
      setFiltersEdit(!filtersEdit);
    }
  };

  const businesMetricsData = useMemo(() => {
    return [
      {
        title: 'Total Revenue',
        type: BusinessMetricsEnum.TOTAL_REVENUE,
        data: fetchTotalRevenueResponse?.data,
        isLoading: fetchTotalRevenueResponse?.isLoading,
        isError: fetchTotalRevenueResponse?.isError,
      },
      {
        title: 'No of Invoices Sent',
        type: BusinessMetricsEnum.NO_OF_INVOICES_SENT,
        data: noOfInvoicesSentResponse?.data,
        isLoading: noOfInvoicesSentResponse?.isLoading,
        isError: noOfInvoicesSentResponse?.isError,
      },
      {
        title: 'Total Invoice Amount',
        type: BusinessMetricsEnum.TOTAL_INVOICE_AMOUNT,
        data: totalInvoicesAmountResponse?.data,
        isLoading: totalInvoicesAmountResponse?.isLoading,
        isError: totalInvoicesAmountResponse?.isError,
      },
      {
        title: 'Total Outstanding',
        type: BusinessMetricsEnum.TOTAL_OUTSTANDING,
        data: totalOutstandingResponse?.data,
        isLoading: totalOutstandingResponse?.isLoading,
        isError: totalOutstandingResponse?.isError,
      },
      {
        title: 'Total Payments Received',
        type: BusinessMetricsEnum.TOTAL_PAYMENTS_RECEIVED,
        data: totalPaymentsReceivedResponse?.data,
        isLoading: totalPaymentsReceivedResponse?.isLoading,
        isError: totalPaymentsReceivedResponse?.isError,
      },
    ];
  }, [
    fetchTotalRevenueResponse,
    noOfInvoicesSentResponse,
    totalInvoicesAmountResponse,
    totalOutstandingResponse,
    totalPaymentsReceivedResponse,
  ]);

  useEffect(() => {
    if (appliedFiltersData?.length > 0) {
      setFiltersEdit(true);
    } else {
      setFiltersEdit(false);
    }
  }, [appliedFiltersData]);

  useEffect(() => {
    fetchBusinessReports([]);
  }, [
    dateRange?.startDate?.toString(),
    dateRange?.endDate?.toString(),
    compare,
  ]);

  // console.log('appliedFiltersData: ', appliedFiltersData);
  // console.log('dashboardFiltersData: ', dashboardFiltersData);

  return {
    businesMetricsData: businesMetricsData,
    appliedFiltersData: appliedFiltersData,
    fetchDashboardFiltersApi: fetchDashboardFiltersApi,
    dashboardFiltersData: dashboardFiltersData,
    updateDashboardFiltersApi: updateDashboardFiltersApi,
    // filtersOpen,
    filtersEdit,
    setFiltersEdit,
    setAppliedFiltersData,
    onToggleFilter,
    isFilterOptionsLoading: isListLoading,
  };
};
