import React, { useCallback, useRef, useState } from 'react';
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
  getActiveVisitId,
  getAllAssignedCustomers,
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
import {
  AllCustomersChartCard,
  CustomersByOrderValueCard,
  DateRangeInString,
  SalesLeaderBoard,
  SalesMetricsCard,
} from '@zonofi/zono-app';
import { isEmpty } from 'lodash';
import moment from 'moment';

interface SalesHomeProps {
  dateRange: DateRangeInString;
  isRefetch: boolean;
  openClockInModal: () => void;
  showActiveCheckinModal: () => void;
}

export const SalesHome: React.FC<SalesHomeProps> = (props) => {
  const { dateRange, isRefetch } = props;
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

  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const { inviteId: teamMemberId = '' } = userData;
  const currentVisitId = useAppSelector(getActiveVisitId);
  const tripId = useAppSelector(getCurrentTripId);
  const allAssignedCustomers = useAppSelector(getAllAssignedCustomers);
  const allAssignedCustomersIds = React.useMemo(
    () => allAssignedCustomers.map((customer) => customer?.id),
    [allAssignedCustomers]
  );

  const prevDateRangeRef = useRef<DateRangeInString | null>(null);

  const showClockinModal = () => {
    if (currentVisitId) props.showActiveCheckinModal();
    else props.openClockInModal();
  };

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [visitsResponseData, setVisitsResponseData] =
    useState<VisitsRes | null>(null);
  const [salesLeaderBoardData, setSalesLeaderBoardData] =
    useState<SalesLeaderBoardRes | null>(null);
  const [salesOrderReportData, setSalesOrderReportData] =
    useState<SalesOrdersReportRes | null>(null);
  const [salesInvoicesReportData, setSalesInvoicesReportData] =
    useState<SalesInvoicesReportRes | null>(null);
  const [paymentsOrderReportData, setPaymentsOrderReportData] =
    useState<SalesPaymentsReportRes | null>(null);
  const [customerByTopOrderValue, setCustomerByTopOrderValue] =
    useState<CustomerByOrderValueRes | null>(null);
  const [customerByBottomOrderValue, setCustomerByBottomOrderValue] =
    useState<CustomerByOrderValueRes | null>(null);

  const fetchSalesHomeApis = async () => {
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
        tripStockList({ tripId, sellerWorkspaceId: workspaceId }).unwrap();
      }
    };

    const results = await Promise.allSettled([
      fetchConfigDetails({
        workspaceId,
        module: ConfigModule.FIELD_AUTOMATION,
        rollback: false,
      }),
      fetchClockInHistory(),
      fetchTodayCheckInHistory({
        ...(({ teamMemberId, ...rest }) => rest)(payload),
        isActive: true,
      }),
      fetchVisits({
        ...payload,
        isSeller: false,
      }),
      fetchTripStockListData(),
      fetchSalesLeaderBoard({
        ...payload,
        pageNo: 1,
        pageSize: 3,
      }),
      fetchSalesOrderReport(payload),
      fetchSalesInvoicesReport(payload),
      fetchPaymentsOrderReport(payload),
      fetchCustomerByTopOrderValue({
        ...(({ teamMemberId, ...rest }) => rest)(payload),
        sortBy: 'purchaseValue',
        inviteIds: allAssignedCustomersIds,
        limit: 10,
        sortDirection: SortDirection.DESCENDING,
      }),
      fetchCustomerByBottomOrderValue({
        ...(({ teamMemberId, ...rest }) => rest)(payload),
        sortBy: 'purchaseValue',
        inviteIds: allAssignedCustomersIds,
        limit: 10,
        sortDirection: SortDirection.ASCENDING,
      }),
    ]);

    results.forEach((result, index) => {
      if (result.status === 'fulfilled') {
        if (index === 3) setVisitsResponseData(result.value?.data as VisitsRes);
        if (index === 5)
          setSalesLeaderBoardData(result.value?.data as SalesLeaderBoardRes);
        if (index === 6)
          setSalesOrderReportData(result.value?.data as SalesOrdersReportRes);
        if (index === 7)
          setSalesInvoicesReportData(
            result.value?.data as SalesInvoicesReportRes
          );
        if (index === 8)
          setPaymentsOrderReportData(
            result.value?.data as SalesPaymentsReportRes
          );
        if (index === 9)
          setCustomerByTopOrderValue(
            result.value?.data as CustomerByOrderValueRes
          );
        if (index === 10)
          setCustomerByBottomOrderValue(
            result.value?.data as CustomerByOrderValueRes
          );
        setIsLoading(false);
      } else {
        setIsLoading(false);
        console.error(`Report ${index + 1} failed:`, result.reason);
      }
    });
    setIsLoading(false);
  };

  useFocusEffect(
    useCallback(() => {
      if (workspaceId) {
        fetchSalesHomeApis();
        prevDateRangeRef.current = dateRange;
      }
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
      fetchSalesHomeApis();
    }

    prevDateRangeRef.current = dateRange;
  }, [dateRange]);

  React.useEffect(() => {
    if (isRefetch) {
      setIsLoading(true);
      fetchSalesHomeApis();
    }
  }, [isRefetch]);

  return (
    <React.Fragment>
      <SalesMetricsCard
        showClockinModal={showClockinModal}
        dateRange={dateRange}
        salesMetricsCard={visitsResponseData as VisitsRes}
        isLoading={isLoading}
      />
      <SalesLeaderBoard
        salesLeaderBoard={salesLeaderBoardData as SalesLeaderBoardRes}
        dateRange={dateRange}
        isLoading={isLoading}
      />
      <AllCustomersChartCard
        salesOrderReport={salesOrderReportData as SalesOrdersReportRes}
        salesInvoicesReport={salesInvoicesReportData as SalesInvoicesReportRes}
        paymentsOrderReport={paymentsOrderReportData as SalesPaymentsReportRes}
        isLoading={isLoading}
        dateRange={dateRange}
      />
      <CustomersByOrderValueCard
        key="top"
        chartType={'top'}
        dateRange={dateRange}
        customerByOrderValue={
          customerByTopOrderValue as CustomerByOrderValueRes
        }
        isLoading={isLoading}
      />
      <CustomersByOrderValueCard
        key="bottom"
        chartType={'bottom'}
        dateRange={dateRange}
        customerByOrderValue={
          customerByBottomOrderValue as CustomerByOrderValueRes
        }
        isLoading={isLoading}
      />
    </React.Fragment>
  );
};
