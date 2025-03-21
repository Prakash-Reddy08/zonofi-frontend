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
  VisitsRes,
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
  useLazyGetVisitsQuery,
  useLazyTripCheckInHistoryQuery,
  useLazyTripClockInHistoryQuery,
  useLazyTripStockListQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { DateRangeInString } from '../../types';

interface SalesHomeData {
  visitsResponseData: VisitsRes | null;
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
  const [fetchVisits] = useLazyGetVisitsQuery();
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

  const fetchSalesHomeApis = useCallback(async () => {
    setIsLoading(true);
    const payload = {
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
      teamMemberId: String(teamMemberId),
      sellerWorkspaceId: String(workspaceId),
    };

    const fetchClockInHistory = async () => {
      const response = await fetchTodayClockInHistory({
        sellerWorkspaceId: workspaceId,
        teamMemberId: teamMemberId,
        isActive: true,
      }).unwrap();

      if (isEmpty(response.records)) {
        await fetchTodayClockInHistory({
          sellerWorkspaceId: workspaceId,
          teamMemberId: teamMemberId,
          startDate: moment().format('YYYY-MM-DD'),
          endDate: moment().format('YYYY-MM-DD'),
        });
      }
    };

    const fetchTripStockListData = async () => {
      if (tripId) {
        await tripStockList({
          tripId,
          sellerWorkspaceId: workspaceId,
        }).unwrap();
      }
    };

    try {
      const [
        configDetails,
        clockInHistory,
        checkInHistory,
        visits,
        tripStockListData,
        salesLeaderBoard,
        salesOrderReport,
        salesInvoicesReport,
        paymentsOrderReport,
        customerByTopOrderValue,
        customerByBottomOrderValue,
      ] = await Promise.all([
        fetchConfigDetails({
          workspaceId,
          module: ConfigModule.FIELD_AUTOMATION,
          rollback: false,
        }).unwrap(),
        fetchClockInHistory(),
        fetchTodayCheckInHistory({
          sellerWorkspaceId: String(workspaceId),
          isActive: true,
        }).unwrap(),
        fetchVisits({ ...payload, isSeller: false }).unwrap(),
        fetchTripStockListData(),
        fetchSalesLeaderBoard({ ...payload, pageNo: 1, pageSize: 3 }).unwrap(),
        fetchSalesOrderReport(payload).unwrap(),
        fetchSalesInvoicesReport(payload).unwrap(),
        fetchPaymentsOrderReport(payload).unwrap(),
        fetchCustomerByTopOrderValue({
          ...payload,
          sortBy: 'purchaseValue',
          limit: 10,
          sortDirection: SortDirection.DESCENDING,
        }).unwrap(),
        fetchCustomerByBottomOrderValue({
          ...payload,
          sortBy: 'purchaseValue',
          limit: 10,
          sortDirection: SortDirection.ASCENDING,
        }).unwrap(),
      ]);

      setData({
        visitsResponseData: visits,
        salesLeaderBoardData: salesLeaderBoard,
        salesOrderReportData: salesOrderReport,
        salesInvoicesReportData: salesInvoicesReport,
        paymentsOrderReportData: paymentsOrderReport,
        customerByTopOrderValue: customerByTopOrderValue,
        customerByBottomOrderValue: customerByBottomOrderValue,
      });
    } catch (error) {
      console.error('Error fetching sales home data:', error);
    } finally {
      setTimeout(() => setIsLoading(false), 500);
    }
  }, [dateRange, teamMemberId, tripId]);

  useFocusEffect(
    useCallback(() => {
      if (workspaceId) {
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
      fetchSalesHomeApis();
    }
    prevDateRangeRef.current = dateRange;
  }, [dateRange]);

  useEffect(() => {
    if (isRefetch) {
      setIsLoading(true);
      fetchSalesHomeApis();
    }
  }, [isRefetch]);

  return { ...data, isLoading };
};
