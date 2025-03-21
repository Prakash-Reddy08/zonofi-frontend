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

    const promises = [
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
    ];

    Promise.allSettled(promises)
      .then((results) => {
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
                newData.zoAiReportData = result.value as ZoAiReportResponse;
                break;
              case 1:
                newData.revenueReportData =
                  result.value as RevenueReportResponse;
                break;
              case 2:
                newData.receivedOrdersData = result.value
                  ?.data as ReceivedOrdersReportResponse[];
                break;
              case 3:
                newData.dailyPaymentsData =
                  result.value as DailyPaymentsReportResponse;
                break;
              case 4:
                newData.dailyInvoicesData =
                  result.value as DailyInvoicesReportResponse;
                break;
              case 5:
                newData.salesLeaderBoardData =
                  result.value as SalesLeaderBoardRes;
                break;
              case 6:
                newData.customerByTopOrderValue =
                  result.value as CustomersByOrderValueResponse;
                break;
              case 7:
                newData.customerByBottomOrderValue =
                  result.value as CustomersByOrderValueResponse;
                break;
              default:
                break;
            }
          }
        });
        setData(newData);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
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
