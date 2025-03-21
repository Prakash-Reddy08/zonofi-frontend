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
      try {
        const response = await fetchTodayClockInHistory({
          sellerWorkspaceId: workspaceId,
          teamMemberId: teamMemberId,
          isActive: true,
        }).unwrap();

        if (isEmpty(response.records)) {
          return fetchTodayClockInHistory({
            sellerWorkspaceId: workspaceId,
            teamMemberId: teamMemberId,
            startDate: moment().format('YYYY-MM-DD'),
            endDate: moment().format('YYYY-MM-DD'),
          }).unwrap();
        }
      } catch (error) {
        console.error('Error fetching clock-in history:', error);
      }
    };

    const fetchTripStockListData = async () => {
      if (tripId) {
        return tripStockList({
          tripId,
          sellerWorkspaceId: workspaceId,
        }).unwrap();
      }
    };

    const promises = [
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
    ];

    Promise.allSettled(promises)
      .then((results) => {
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
          console.log(`Result at index ${index}:`, result);
          if (result.status === 'fulfilled') {
            switch (index) {
              case 0:
              case 1:
              case 2:
                break;
              case 3:
                newData.visitsResponseData = result.value as VisitsRes;
                break;
              case 4:
                break;
              case 5:
                newData.salesLeaderBoardData =
                  result.value as SalesLeaderBoardRes;
                break;
              case 6:
                newData.salesOrderReportData =
                  result.value as SalesOrdersReportRes;
                break;
              case 7:
                newData.salesInvoicesReportData =
                  result.value as SalesInvoicesReportRes;
                break;
              case 8:
                newData.paymentsOrderReportData =
                  result.value as SalesPaymentsReportRes;
                break;
              case 9:
                newData.customerByTopOrderValue =
                  result.value as CustomerByOrderValueRes;
                break;
              case 10:
                newData.customerByBottomOrderValue =
                  result.value as CustomerByOrderValueRes;
                break;
              default:
                break;
            }
          }
        });

        setData(newData);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('Error in API calls:', error);
        setIsLoading(false);
      });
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
