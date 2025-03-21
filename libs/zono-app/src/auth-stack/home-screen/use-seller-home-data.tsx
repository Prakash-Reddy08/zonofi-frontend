import { useCallback, useEffect, useRef, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  CustomersByOrderValueResponse,
  DailyInvoicesReportResponse,
  DailyPaymentsReportResponse,
  ReceivedOrdersReportResponse,
  RevenueReportResponse,
  SalesLeaderBoardRes,
  SortDirection,
  ZoAiReportResponse,
  dispatch,
  getIsDistributorFlow,
  getUserData,
  getWorkspaceId,
  updateIsDistributorFlow,
  useAppSelector,
  useDailyInvoicesReportMutation,
  useDailyPaymentsReportMutation,
  useGetSalesLeaderBoardMutation,
  useReceivedOrdersReportMutation,
  useRevenueReportMutation,
  useTopCustomersByOrderValueMutation,
  useZoaiReportMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { DateRangeInString } from '../../types';

interface SellerHomeData {
  revenueReportData: RevenueReportResponse | null;
  zoAiReportData: ZoAiReportResponse | null;
  receivedOrdersData: ReceivedOrdersReportResponse[];
  dailyPaymentsData: DailyPaymentsReportResponse | null;
  dailyInvoicesData: DailyInvoicesReportResponse | null;
  salesLeaderBoardData: SalesLeaderBoardRes | null;
  customerByTopOrderValue: CustomersByOrderValueResponse | null;
  customerByBottomOrderValue: CustomersByOrderValueResponse | null;
}

export const useSellerHomeData = (
  dateRange: DateRangeInString,
  isRefetch: boolean
) => {
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { inviteId: teamMemberId, workspaceId: sellerWorkspaceId } =
    useAppSelector(getUserData);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [data, setData] = useState<SellerHomeData>({
    revenueReportData: null,
    zoAiReportData: null,
    receivedOrdersData: [],
    dailyPaymentsData: null,
    dailyInvoicesData: null,
    salesLeaderBoardData: null,
    customerByTopOrderValue: null,
    customerByBottomOrderValue: null,
  });

  const prevDateRangeRef = useRef<DateRangeInString | null>(null);

  const [fetchRevenueReport] = useRevenueReportMutation();
  const [fetchZoAiReport] = useZoaiReportMutation();
  const [fetchReceivedOrders] = useReceivedOrdersReportMutation();
  const [fetchDailyPayments] = useDailyPaymentsReportMutation();
  const [fetchDailyInvoices] = useDailyInvoicesReportMutation();
  const [fetchSalesLeaderBoard] = useGetSalesLeaderBoardMutation();
  const [sellerCustomerByTopOrderValue] = useTopCustomersByOrderValueMutation();
  const [sellerCustomerByBottomOrderValue] =
    useTopCustomersByOrderValueMutation();

  const fetchSellerHomeApis = useCallback(async () => {
    setIsLoading(true);

    const payload = {
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD'),
      teamMemberId: String(teamMemberId),
      sellerWorkspaceId: String(sellerWorkspaceId),
    };

    try {
      const [
        zoAiReport,
        revenueReport,
        receivedOrders,
        dailyPayments,
        dailyInvoices,
        salesLeaderBoard,
        topCustomers,
        bottomCustomers,
      ] = await Promise.all([
        fetchZoAiReport({
          dueDate: new Date().toISOString(),
          sellerWorkspaceId: workspaceId,
        }).unwrap(),
        fetchRevenueReport({
          revenueDate: moment().format('YYYY-MM-DD'),
          sellerWorkspaceId: workspaceId,
        }).unwrap(),
        fetchReceivedOrders({ ...payload, viewField: 'count' }).unwrap(),
        fetchDailyPayments(payload).unwrap(),
        fetchDailyInvoices(payload).unwrap(),
        fetchSalesLeaderBoard({ ...payload, pageNo: 1, pageSize: 3 }).unwrap(),
        sellerCustomerByTopOrderValue({
          ...(({ teamMemberId, ...rest }) => rest)(payload),
          sortDirection: SortDirection.DESCENDING,
          pageNo: 1,
          pageSize: 10,
        }).unwrap(),
        sellerCustomerByBottomOrderValue({
          ...(({ teamMemberId, ...rest }) => rest)(payload),
          sortDirection: SortDirection.ASCENDING,
          pageNo: 1,
          pageSize: 10,
        }).unwrap(),
      ]);

      setData({
        revenueReportData: revenueReport,
        zoAiReportData: zoAiReport,
        receivedOrdersData: receivedOrders?.data,
        dailyPaymentsData: dailyPayments,
        dailyInvoicesData: dailyInvoices,
        salesLeaderBoardData: salesLeaderBoard,
        customerByTopOrderValue: topCustomers,
        customerByBottomOrderValue: bottomCustomers,
      });
    } catch (error) {
      console.error('Error fetching seller home data:', error);
    } finally {
      setTimeout(() => setIsLoading(false), 500);
    }
  }, [dateRange, teamMemberId]);

  useFocusEffect(
    useCallback(() => {
      if (isDistributorFlow) dispatch(updateIsDistributorFlow(false));
    }, [isDistributorFlow])
  );

  useFocusEffect(
    useCallback(() => {
      fetchSellerHomeApis();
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
      fetchSellerHomeApis();
    }

    prevDateRangeRef.current = dateRange;
  }, [dateRange]);

  useEffect(() => {
    if (isRefetch) {
      setIsLoading(true);
      fetchSellerHomeApis();
    }
  }, [isRefetch]);

  return { ...data, isLoading };
};
