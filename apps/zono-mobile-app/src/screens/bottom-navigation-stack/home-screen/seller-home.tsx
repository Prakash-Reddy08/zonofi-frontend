import React, { useRef, useState } from 'react';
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
import {
  AllCustomersChartCard,
  CustomersByOrderValueCard,
  DateRangeInString,
  globalStyles,
  QuickLinksGroup,
  RevenueMetricsCard,
  SalesLeaderBoard,
  ZoAiInsightsCard,
} from '@zonofi/zono-app';
import moment from 'moment';

interface SellerHomeProps {
  dateRange: DateRangeInString;
  isRefetch: boolean;
}

export const SellerHome: React.FC<SellerHomeProps> = (props) => {
  const { dateRange, isRefetch } = props;
  const isDistributorFlow = useAppSelector(getIsDistributorFlow);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { inviteId: teamMemberId, workspaceId: sellerWorkspaceId } =
    useAppSelector(getUserData);

  useFocusEffect(
    React.useCallback(() => {
      if (isDistributorFlow) dispatch(updateIsDistributorFlow(false));
    }, [isDistributorFlow])
  );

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

  // States for API data
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [revenueReportData, setRevenueReportData] =
    useState<RevenueReportResponse | null>(null);
  const [zoAiReportData, setZoAiReportData] =
    useState<ZoAiReportResponse | null>(null);
  const [receivedOrdersData, setReceivedOrdersData] = useState<
    ReceivedOrdersReportResponse[]
  >([]);
  const [dailyPaymentsData, setDailyPaymentsData] =
    useState<DailyPaymentsReportResponse | null>(null);
  const [dailyInvoicesData, setDailyInvoicesData] =
    useState<DailyInvoicesReportResponse | null>(null);
  const [salesLeaderBoardData, setSalesLeaderBoardData] =
    useState<SalesLeaderBoardRes | null>(null);
  const [customerByTopOrderValue, setCustomerByTopOrderValue] =
    useState<CustomersByOrderValueResponse | null>(null);
  const [customerByBottomOrderValue, setCustomerByBottomOrderValue] =
    useState<CustomersByOrderValueResponse | null>(null);

  const fetchSellerHomeApis = async () => {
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

    results.forEach((result, index) => {
      if (result.status === 'fulfilled') {
        if (index === 0)
          setZoAiReportData(result.value?.data as ZoAiReportResponse);
        if (index === 1)
          setRevenueReportData(result.value?.data as RevenueReportResponse);
        if (index === 2)
          setReceivedOrdersData(
            result.value?.data?.data as ReceivedOrdersReportResponse[]
          );
        if (index === 3)
          setDailyPaymentsData(
            result.value?.data as DailyPaymentsReportResponse
          );
        if (index === 4)
          setDailyInvoicesData(
            result.value?.data as DailyInvoicesReportResponse
          );
        if (index === 5)
          setSalesLeaderBoardData(result.value?.data as SalesLeaderBoardRes);
        if (index === 6)
          setCustomerByTopOrderValue(
            result.value?.data as CustomersByOrderValueResponse
          );
        if (index === 7)
          setCustomerByBottomOrderValue(
            result.value?.data as CustomersByOrderValueResponse
          );
        setIsLoading(false);
      } else {
        setIsLoading(false);
        console.error(`Report ${index + 1} failed:`, result.reason);
      }
    });
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchSellerHomeApis();
      prevDateRangeRef.current = dateRange;
    }, [])
  );

  React.useEffect(() => {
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

  React.useEffect(() => {
    if (isRefetch) {
      setIsLoading(true);
      fetchSellerHomeApis();
    }
  }, [isRefetch]);

  return (
    <React.Fragment>
      <RevenueMetricsCard
        revenueMetricsData={revenueReportData as RevenueReportResponse}
        isLoading={isLoading}
      />
      <ZoAiInsightsCard
        zoAiInsightsData={zoAiReportData as ZoAiReportResponse}
        isLoading={isLoading}
      />

      {/* No api calls */}
      <QuickLinksGroup
        containerStyle={globalStyles.mT0}
        isDistributorFlow={false}
      />

      <AllCustomersChartCard
        receivedOrdersReport={receivedOrdersData}
        dailyPaymentsReport={dailyPaymentsData as DailyPaymentsReportResponse}
        dailyInvoicesReport={dailyInvoicesData as DailyInvoicesReportResponse}
        isLoading={isLoading}
        dateRange={dateRange}
      />
      <SalesLeaderBoard
        salesLeaderBoard={salesLeaderBoardData as SalesLeaderBoardRes}
        dateRange={dateRange}
        isLoading={isLoading}
      />
      <CustomersByOrderValueCard
        key="top"
        chartType={'top'}
        dateRange={dateRange}
        sellerCustomerByOrderValue={
          customerByTopOrderValue as CustomersByOrderValueResponse
        }
        isLoading={isLoading}
      />
      <CustomersByOrderValueCard
        key="bottom"
        chartType={'bottom'}
        dateRange={dateRange}
        sellerCustomerByOrderValue={
          customerByBottomOrderValue as CustomersByOrderValueResponse
        }
        isLoading={isLoading}
      />
    </React.Fragment>
  );
};
