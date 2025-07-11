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

  const [fetchConfigDetails] = useLazyGetConfigDetailsQuery();
  const [fetchTodayClockInHistory] = useLazyTripClockInHistoryQuery();
  const [fetchTodayCheckInHistory] = useLazyTripCheckInHistoryQuery();
  const [fetchVisits] = useLazyGetWebVisitsQuery();
  const [tripStockList] = useLazyTripStockListQuery();
  const [fetchSalesLeaderBoard] = useGetSalesLeaderBoardMutation();
  const [fetchSalesOrderReport] = useGetSalesOrdersReportMutation();
  const [fetchSalesInvoicesReport] = useGetSalesInvoicesReportMutation();
  const [fetchPaymentsOrderReport] = useGetSalesPaymentsReportMutation();
  const [fetchCustomerByTopOrderValue] = useGetCustomersByOrderValueMutation();
  const [fetchCustomerByBottomOrderValue] =
    useGetCustomersByOrderValueMutation();

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [data, setData] = useState<SalesHomeData>({
    visitsResponseData: null,
    salesLeaderBoardData: null,
    salesOrderReportData: null,
    salesInvoicesReportData: null,
    paymentsOrderReportData: null,
    customerByTopOrderValue: null,
    customerByBottomOrderValue: null,
  });

  const prevDateRangeRef = useRef<DateRangeInString | null>(null);

  const fetchAdditionalData = useCallback(async () => {
    try {
      await fetchConfigDetails({
        workspaceId,
        module: ConfigModule.FIELD_AUTOMATION,
        rollback: false,
      }).unwrap();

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

      await fetchTodayCheckInHistory({
        sellerWorkspaceId: String(workspaceId),
        isActive: true,
      }).unwrap();

      if (tripId) {
        await tripStockList({
          tripId,
          sellerWorkspaceId: workspaceId,
        }).unwrap();
      }
    } catch (error) {
      console.error('Error in additional API calls:', error);
    }
  }, [workspaceId, teamMemberId, tripId]);

  const fetchSalesHomeApis = useCallback(async () => {
    const payload = {
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
      teamMemberId: String(teamMemberId),
      sellerWorkspaceId: String(workspaceId),
    };

    try {
      const visitsResponseData = await fetchVisits({
        ...payload,
        isSeller: false,
      }).unwrap();

      const salesLeaderBoardData = await fetchSalesLeaderBoard({
        ...payload,
        pageNo: 1,
        pageSize: 3,
      }).unwrap();

      const salesOrderReportData = await fetchSalesOrderReport(
        payload
      ).unwrap();

      const salesInvoicesReportData = await fetchSalesInvoicesReport(
        payload
      ).unwrap();

      const paymentsOrderReportData = await fetchPaymentsOrderReport(
        payload
      ).unwrap();

      const customerByTopOrderValue = await fetchCustomerByTopOrderValue({
        ...payload,
        sortBy: 'purchaseValue',
        limit: 10,
        sortDirection: SortDirection.DESCENDING,
      }).unwrap();

      const customerByBottomOrderValue = await fetchCustomerByBottomOrderValue({
        ...payload,
        sortBy: 'purchaseValue',
        limit: 10,
        sortDirection: SortDirection.ASCENDING,
      }).unwrap();

      setData({
        visitsResponseData,
        salesLeaderBoardData,
        salesOrderReportData,
        salesInvoicesReportData,
        paymentsOrderReportData,
        customerByTopOrderValue,
        customerByBottomOrderValue,
      });
    } catch (error) {
      console.error('Error in API calls:', error);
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

  return { ...data, isLoading };
};
