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
  isRefetch: boolean
) => {
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { inviteId: teamMemberId } = useAppSelector(getUserData);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const prevDateRangeRef = useRef<DateRangeInString | null>(null);

  const [fetchConversationStatuses] = useLazyGetConversationStatusesQuery();
  const [fetchRevenueReport, fetchRevenueReportResponse] =
    useRevenueReportMutation();
  const [fetchZoAiReport, fetchZoAiReportResponse] = useZoaiReportMutation();
  const [fetchReceivedOrders, fetchReceivedOrdersResponse] =
    useReceivedOrdersReportMutation();
  const [fetchDailyPayments, fetchDailyPaymentsResponse] =
    useDailyPaymentsReportMutation();
  const [fetchDailyInvoices, fetchDailyInvoicesResponse] =
    useDailyInvoicesReportMutation();
  const [fetchSalesLeaderBoard, fetchSalesLeaderBoardResponse] =
    useGetSalesLeaderBoardMutation();
  const [sellerCustomerByTopOrderValue, sellerCustomerByTopOrderValueResponse] =
    useTopCustomersByOrderValueMutation();
  const [
    sellerCustomerByBottomOrderValue,
    sellerCustomerByBottomOrderValueResponse,
  ] = useTopCustomersByOrderValueMutation();

  const [fetchConversationsApi, fetchConversationsApiResponse] =
    useLazyGetConversationsQuery();

  const fetchSellerHomeApis = useCallback(async () => {
    const payload = {
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
      teamMemberId: String(teamMemberId),
      sellerWorkspaceId: String(workspaceId),
    };

    try {
      await fetchConversationStatuses({ sellerWorkspaceId: workspaceId });

      await Promise.allSettled([
        fetchZoAiReport({
          dueDate: new Date().toISOString(),
          sellerWorkspaceId: workspaceId,
        }),
        fetchRevenueReport({
          revenueDate: moment().format('YYYY-MM-DD'),
          sellerWorkspaceId: workspaceId,
        }),
        fetchReceivedOrders({
          ...payload,
          viewField: 'count',
        }),
        fetchDailyPayments(payload),
        fetchDailyInvoices(payload),
        fetchSalesLeaderBoard({
          ...payload,
          pageNo: 1,
          pageSize: 3,
        }),
        sellerCustomerByTopOrderValue({
          ...(({ teamMemberId, ...rest }) => rest)(payload),
          sortDirection: SortDirection.DESCENDING,
          pageNo: 1,
          pageSize: 10,
        }),
        sellerCustomerByBottomOrderValue({
          ...(({ teamMemberId, ...rest }) => rest)(payload),
          sortDirection: SortDirection.ASCENDING,
          pageNo: 1,
          pageSize: 10,
        }),
        fetchConversationsApi({
          sellerWorkspaceId: workspaceId,
          limit: 1,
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

  const data: SellerHomeData = {
    revenueReportData: fetchRevenueReportResponse?.data ?? null,
    zoAiReportData: fetchZoAiReportResponse?.data ?? null,
    receivedOrdersData: fetchReceivedOrdersResponse?.data?.data ?? [],
    dailyPaymentsData: fetchDailyPaymentsResponse?.data ?? null,
    dailyInvoicesData: fetchDailyInvoicesResponse?.data ?? null,
    salesLeaderBoardData: fetchSalesLeaderBoardResponse?.data ?? null,
    customerByTopOrderValue:
      sellerCustomerByTopOrderValueResponse?.data ?? null,
    customerByBottomOrderValue:
      sellerCustomerByBottomOrderValueResponse?.data ?? null,
    currentConversation: fetchConversationsApiResponse?.data?.data?.[0] ?? null,
  };

  return { ...data, isLoading };
};
