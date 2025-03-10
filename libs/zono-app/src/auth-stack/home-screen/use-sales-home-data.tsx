import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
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
  const allAssignedCustomers = useAppSelector(getAllAssignedCustomers);
  const allAssignedCustomersIds = useMemo(
    () => allAssignedCustomers.map((customer) => customer?.id),
    [allAssignedCustomers]
  );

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
      fetchSalesLeaderBoard({ ...payload, pageNo: 1, pageSize: 3 }),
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

    const newData: SalesHomeData = {
      visitsResponseData: null,
      salesLeaderBoardData: null,
      salesOrderReportData: null,
      salesInvoicesReportData: null,
      paymentsOrderReportData: null,
      customerByTopOrderValue: null,
      customerByBottomOrderValue: null,
    };

    results.forEach((result, index) => {
      if (result.status === 'fulfilled') {
        switch (index) {
          case 3:
            newData.visitsResponseData = result.value?.data as VisitsRes;
            break;
          case 5:
            newData.salesLeaderBoardData = result.value
              ?.data as SalesLeaderBoardRes;
            break;
          case 6:
            newData.salesOrderReportData = result.value
              ?.data as SalesOrdersReportRes;
            break;
          case 7:
            newData.salesInvoicesReportData = result.value
              ?.data as SalesInvoicesReportRes;
            break;
          case 8:
            newData.paymentsOrderReportData = result.value
              ?.data as SalesPaymentsReportRes;
            break;
          case 9:
            newData.customerByTopOrderValue = result.value
              ?.data as CustomerByOrderValueRes;
            break;
          case 10:
            newData.customerByBottomOrderValue = result.value
              ?.data as CustomerByOrderValueRes;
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
  }, [dateRange, teamMemberId, tripId, allAssignedCustomersIds]);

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
