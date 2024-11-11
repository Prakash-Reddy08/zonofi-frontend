import React, { useEffect } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  BusinessMetricsEnum,
  useBusinessSummaryReportMutation,
} from '@zonofi/seller-rtk-store';
import { SelectedReportDate } from '@zonofi/shared';
import moment from 'moment';

interface BusinessMetricsHookProps {
  selectedDate: SelectedReportDate;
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
  const [fetchNoOfOrdersConfirmed, noOfOrdersConfirmedResponse] =
    useBusinessSummaryReportMutation();
  const [fetchTotalOutstanding, totalOutstandingResponse] =
    useBusinessSummaryReportMutation();

  const workspaceId = useAppSelector(getWorkspaceId);

  const fetchBusinessReportApi = (
    fetchBusinessReport,
    reportType: BusinessMetricsEnum
  ) => {
    fetchBusinessReport({
      startDate: moment(selectedDate?.dateTime?.startDate)
      .format('YYYY-MM-DD')
      .toString(),
      endDate: moment(selectedDate?.dateTime?.endDate)
      .format('YYYY-MM-DD')
      .toString(),
      sellerWorkspaceId: workspaceId,
      compare: compare,
      report: reportType,
    });
  };

  useEffect(() => {
    fetchBusinessReportApi(
      fetchTotalRevenue,
      BusinessMetricsEnum.TOTAL_REVENUE
    );
    fetchBusinessReportApi(
      fetchNoOfInvoicesSent,
      BusinessMetricsEnum.NO_OF_INVOICES_SENT
    );
    fetchBusinessReportApi(
      fetchNoOfOrdersConfirmed,
      BusinessMetricsEnum.NO_OF_ORDERS_CONFIRMED
    );
    fetchBusinessReportApi(
      fetchTotalOutstanding,
      BusinessMetricsEnum.TOTAL_OUTSTANDING
    );
  }, [selectedDate]);

  const businesMetricsData = [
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
      title: 'No of Orders Confirmed',
      type:  BusinessMetricsEnum.NO_OF_ORDERS_CONFIRMED,
      data: noOfOrdersConfirmedResponse?.data,
      isLoading: noOfOrdersConfirmedResponse?.isLoading,
      isError: noOfOrdersConfirmedResponse?.isError,
    },
    {
      title: 'Total Outstanding',
      type: BusinessMetricsEnum.TOTAL_OUTSTANDING,
      data: totalOutstandingResponse?.data,
      isLoading: totalOutstandingResponse?.isLoading,
      isError: totalOutstandingResponse?.isError,
    },
  ];

  return businesMetricsData;
};
