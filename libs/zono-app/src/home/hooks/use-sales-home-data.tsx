import { useCallback, useEffect, useRef, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  ConfigModule,
  CustomerByOrderValueRes,
  SalesInvoicesReportRes,
  SalesLeaderBoardRes,
  SalesOrdersReportRes,
  SalesPaymentsReportRes,
  SortDirection,
  VisitsV2Res,
  getCurrentTripId,
  getFieldAutomationConfig,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetCustomersByOrderValueMutation,
  useGetSalesInvoicesReportMutation,
  useGetSalesLeaderBoardMutation,
  useGetSalesOrdersReportMutation,
  useGetSalesPaymentsReportMutation,
  useLazyGetConfigDetailsQuery,
  useLazyGetWebVisitsQuery,
  useLazyTripCheckInHistoryQuery,
  useLazyTripClockInHistoryQuery,
  useLazyTripStockListQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { DateRangeInString } from '../../types';

interface SalesHomeData {
  visitsResponseData: VisitsV2Res[] | null;
  salesLeaderBoardData: SalesLeaderBoardRes | null;
  salesOrderReportData: SalesOrdersReportRes | null;
  salesInvoicesReportData: SalesInvoicesReportRes | null;
  paymentsOrderReportData: SalesPaymentsReportRes | null;
  customerByTopOrderValue: CustomerByOrderValueRes | null;
  customerByBottomOrderValue: CustomerByOrderValueRes | null;
}

export const useSalesHomeData = (
  dateRange: DateRangeInString,
  isRefetch: boolean
) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const { inviteId: teamMemberId = '' } = userData;
  const tripId = useAppSelector(getCurrentTripId);
  const fieldAutomationConfig = useAppSelector(getFieldAutomationConfig);

  const [fetchConfigDetails] = useLazyGetConfigDetailsQuery();
  const [fetchTodayClockInHistory] = useLazyTripClockInHistoryQuery();
  const [fetchTodayCheckInHistory] = useLazyTripCheckInHistoryQuery();
  const [tripStockList] = useLazyTripStockListQuery();
  const [fetchVisits, fetchVisitsResponse] = useLazyGetWebVisitsQuery();
  const [fetchSalesLeaderBoard, fetchSalesLeaderBoardResponse] =
    useGetSalesLeaderBoardMutation();
  const [fetchSalesOrderReport, fetchSalesOrderReportResponse] =
    useGetSalesOrdersReportMutation();
  const [fetchSalesInvoicesReport, fetchSalesInvoicesReportResponse] =
    useGetSalesInvoicesReportMutation();
  const [fetchPaymentsOrderReport, fetchPaymentsOrderReportResponse] =
    useGetSalesPaymentsReportMutation();
  const [fetchCustomerByTopOrderValue, fetchCustomerByTopOrderValueResponse] =
    useGetCustomersByOrderValueMutation();
  const [
    fetchCustomerByBottomOrderValue,
    fetchCustomerByBottomOrderValueResponse,
  ] = useGetCustomersByOrderValueMutation();

  const [isLoading, setIsLoading] = useState<boolean>(true);

  const prevDateRangeRef = useRef<DateRangeInString | null>(null);

  const fetchAdditionalData = useCallback(async () => {
    try {
      const clockInHistory = await fetchTodayClockInHistory({
        sellerWorkspaceId: workspaceId,
        teamMemberId: teamMemberId,
        isActive: true,
      }).unwrap();

      if (isEmpty(clockInHistory.records)) {
        await fetchTodayClockInHistory({
          sellerWorkspaceId: workspaceId,
          teamMemberId: teamMemberId,
          startDate: moment().format('YYYY-MM-DD'),
          endDate: moment().format('YYYY-MM-DD'),
        }).unwrap();
      }

      if (fieldAutomationConfig.enableTripStockEntry && tripId) {
        await tripStockList({
          tripId,
          sellerWorkspaceId: workspaceId,
        }).unwrap();
      }
    } catch (error) {
      console.log('Error in additional API calls:', error);
    }
  }, [teamMemberId, tripId, fieldAutomationConfig]);

  const fetchSalesHomeApis = useCallback(async () => {
    const payload = {
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
      teamMemberId: String(teamMemberId),
      sellerWorkspaceId: String(workspaceId),
    };

    try {
      await Promise.allSettled([
        fetchConfigDetails({
          workspaceId,
          module: ConfigModule.FIELD_AUTOMATION,
          rollback: false,
        }),
        fetchTodayCheckInHistory({
          sellerWorkspaceId: String(workspaceId),
          isActive: true,
        }),
        fetchVisits({ ...payload, isSeller: false }),
        fetchSalesLeaderBoard({
          ...payload,
          pageNo: 1,
          pageSize: 3,
        }),
        fetchSalesOrderReport(payload),
        fetchSalesInvoicesReport(payload),
        fetchPaymentsOrderReport(payload),
        fetchCustomerByTopOrderValue({
          ...payload,
          sortBy: 'purchaseValue',
          limit: 10,
          sortDirection: SortDirection.DESCENDING,
        }),
        fetchCustomerByBottomOrderValue({
          ...payload,
          sortBy: 'purchaseValue',
          limit: 10,
          sortDirection: SortDirection.ASCENDING,
        }),
      ]);
    } catch (error) {
      console.log('Error in API calls:', error);
    } finally {
      setIsLoading(false);
    }
  }, [dateRange, teamMemberId]);

  useFocusEffect(
    useCallback(() => {
      if (workspaceId) {
        fetchAdditionalData();
        fetchSalesHomeApis();
      }
      prevDateRangeRef.current = dateRange;
    }, [])
  );

  useEffect(() => {
    const prevDateRange = prevDateRangeRef.current;
    if (
      !prevDateRange ||
      prevDateRange.startDate !== dateRange.startDate ||
      prevDateRange.endDate !== dateRange.endDate
    ) {
      setIsLoading(true);
      fetchAdditionalData();
      fetchSalesHomeApis();
    }
    prevDateRangeRef.current = dateRange;
  }, [dateRange]);

  useEffect(() => {
    if (isRefetch) {
      setIsLoading(true);
      fetchAdditionalData();
      fetchSalesHomeApis();
    }
  }, [isRefetch]);

  const data: SalesHomeData = {
    visitsResponseData: fetchVisitsResponse?.data ?? null,
    salesLeaderBoardData: fetchSalesLeaderBoardResponse?.data ?? null,
    salesOrderReportData: fetchSalesOrderReportResponse?.data ?? null,
    salesInvoicesReportData: fetchSalesInvoicesReportResponse?.data ?? null,
    paymentsOrderReportData: fetchPaymentsOrderReportResponse?.data ?? null,
    customerByTopOrderValue: fetchCustomerByTopOrderValueResponse?.data ?? null,
    customerByBottomOrderValue:
      fetchCustomerByBottomOrderValueResponse?.data ?? null,
  };

  return { ...data, isLoading };
};
