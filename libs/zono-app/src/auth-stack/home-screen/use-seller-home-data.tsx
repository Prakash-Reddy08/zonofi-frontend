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
    const payload = {
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
      teamMemberId: String(teamMemberId),
      sellerWorkspaceId: String(sellerWorkspaceId),
    };

    const results = await Promise.allSettled([
      fetchZoAiReport({
        dueDate: new Date().toISOString(),
        sellerWorkspaceId: workspaceId,
      }),
      fetchRevenueReport({
        revenueDate: moment().format('YYYY-MM-DD'),
        sellerWorkspaceId: workspaceId,
      }),
      fetchReceivedOrders({ ...payload, viewField: 'count' }),
      fetchDailyPayments(payload),
      fetchDailyInvoices(payload),
      fetchSalesLeaderBoard({ ...payload, pageNo: 1, pageSize: 3 }),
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
    ]);

    const newData: SellerHomeData = {
      revenueReportData: null,
      zoAiReportData: null,
      receivedOrdersData: [],
      dailyPaymentsData: null,
      dailyInvoicesData: null,
      salesLeaderBoardData: null,
      customerByTopOrderValue: null,
      customerByBottomOrderValue: null,
    };

    results.forEach((result, index) => {
      if (result.status === 'fulfilled') {
        switch (index) {
          case 0:
            newData.zoAiReportData = result.value?.data as ZoAiReportResponse;
            break;
          case 1:
            newData.revenueReportData = result.value
              ?.data as RevenueReportResponse;
            break;
          case 2:
            newData.receivedOrdersData = result.value?.data
              ?.data as ReceivedOrdersReportResponse[];
            break;
          case 3:
            newData.dailyPaymentsData = result.value
              ?.data as DailyPaymentsReportResponse;
            break;
          case 4:
            newData.dailyInvoicesData = result.value
              ?.data as DailyInvoicesReportResponse;
            break;
          case 5:
            newData.salesLeaderBoardData = result.value
              ?.data as SalesLeaderBoardRes;
            break;
          case 6:
            newData.customerByTopOrderValue = result.value
              ?.data as CustomersByOrderValueResponse;
            break;
          case 7:
            newData.customerByBottomOrderValue = result.value
              ?.data as CustomersByOrderValueResponse;
            break;
          default:
            break;
        }
        setIsLoading(false);
      } else {
        setIsLoading(false);
        console.error(`Report ${index + 1} failed:`, result.reason);
      }
    });

    setData(newData);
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
