import { useCallback, useEffect, useRef, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  ConversationData,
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
  useLazyGetConversationStatusesQuery,
  useLazyGetConversationsQuery,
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
  currentConversation: ConversationData | null;
}

export const useSellerHomeData = (
  dateRange: DateRangeInString,
  isRefetch: boolean,
) => {
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { inviteId: teamMemberId } = useAppSelector(getUserData);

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
    currentConversation: null,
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
  const [fetchConversationStatuses] = useLazyGetConversationStatusesQuery();
  const [fetchConversationsApi] = useLazyGetConversationsQuery();

  const fetchSellerHomeApis = useCallback(async () => {
    const payload = {
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
      teamMemberId: String(teamMemberId),
      sellerWorkspaceId: String(workspaceId),
    };

    try {
      await fetchConversationStatuses({
        sellerWorkspaceId: workspaceId,
      });

      const zoAiReportData = await fetchZoAiReport({
        dueDate: new Date().toISOString(),
        sellerWorkspaceId: workspaceId,
      }).unwrap();

      const revenueReportData = await fetchRevenueReport({
        revenueDate: moment().format('YYYY-MM-DD'),
        sellerWorkspaceId: workspaceId,
      }).unwrap();

      const receivedOrdersData = await fetchReceivedOrders({
        ...payload,
        viewField: 'count',
      }).unwrap();

      const dailyPaymentsData = await fetchDailyPayments(payload).unwrap();

      const dailyInvoicesData = await fetchDailyInvoices(payload).unwrap();

      const salesLeaderBoardData = await fetchSalesLeaderBoard({
        ...payload,
        pageNo: 1,
        pageSize: 3,
      }).unwrap();

      const customerByTopOrderValue = await sellerCustomerByTopOrderValue({
        ...(({ teamMemberId, ...rest }) => rest)(payload),
        sortDirection: SortDirection.DESCENDING,
        pageNo: 1,
        pageSize: 10,
      }).unwrap();

      const customerByBottomOrderValue = await sellerCustomerByBottomOrderValue(
        {
          ...(({ teamMemberId, ...rest }) => rest)(payload),
          sortDirection: SortDirection.ASCENDING,
          pageNo: 1,
          pageSize: 10,
        },
      ).unwrap();

      const currentConversationData = await fetchConversationsApi({
        sellerWorkspaceId: workspaceId,
        limit: 1,
        startDate: dateRange?.startDate,
        endDate: dateRange?.endDate,
      }).unwrap();

      setData({
        zoAiReportData,
        revenueReportData,
        receivedOrdersData: receivedOrdersData?.data || [],
        dailyPaymentsData,
        dailyInvoicesData,
        salesLeaderBoardData,
        customerByTopOrderValue,
        customerByBottomOrderValue,
        currentConversation: currentConversationData?.data?.[0] || [],
      });
    } catch (error) {
      console.error('Error in API calls:', error);
    } finally {
      setIsLoading(false);
    }
  }, [dateRange, teamMemberId]);

  useFocusEffect(
    useCallback(() => {
      if (isDistributorFlow) dispatch(updateIsDistributorFlow(false));
    }, [isDistributorFlow]),
  );

  useFocusEffect(
    useCallback(() => {
      fetchSellerHomeApis();
      prevDateRangeRef.current = dateRange;
    }, []),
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
