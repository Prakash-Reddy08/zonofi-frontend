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

  const fetchAdditionalData = useCallback(() => {
    try {
      fetchConfigDetails({
        workspaceId,
        module: ConfigModule.FIELD_AUTOMATION,
        rollback: false,
      }).unwrap();

      fetchTodayClockInHistory({
        sellerWorkspaceId: workspaceId,
        teamMemberId: teamMemberId,
        isActive: true,
      })
        .unwrap()
        .then((clockInHistory) => {
          if (isEmpty(clockInHistory.records)) {
            fetchTodayClockInHistory({
              sellerWorkspaceId: workspaceId,
              teamMemberId: teamMemberId,
              startDate: moment().format('YYYY-MM-DD'),
              endDate: moment().format('YYYY-MM-DD'),
            }).unwrap();
          }
        });

      fetchTodayCheckInHistory({
        sellerWorkspaceId: String(workspaceId),
        isActive: true,
      }).unwrap();

      if (tripId) {
        tripStockList({
          tripId,
          sellerWorkspaceId: workspaceId,
        }).unwrap();
      }
    } catch (error) {
      console.error('Error in additional API calls:', error);
    }
  }, []);

  const fetchSalesHomeApis = useCallback(async () => {
    const payload = {
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
      teamMemberId: String(teamMemberId),
      sellerWorkspaceId: String(workspaceId),
    };

    try {
      fetchVisits({ ...payload, isSeller: false })
        .unwrap()
        .then((data) => {
          setData((prevData) => ({
            ...prevData,
            visitsResponseData: data,
          }));
        });

      fetchSalesLeaderBoard({ ...payload, pageNo: 1, pageSize: 3 })
        .unwrap()
        .then((data) => {
          setData((prevData) => ({
            ...prevData,
            salesLeaderBoardData: data,
          }));
        });

      fetchSalesOrderReport(payload)
        .unwrap()
        .then((data) => {
          setData((prevData) => ({
            ...prevData,
            salesOrderReportData: data,
          }));
        });

      fetchSalesInvoicesReport(payload)
        .unwrap()
        .then((data) => {
          setData((prevData) => ({
            ...prevData,
            salesInvoicesReportData: data,
          }));
        });

      fetchPaymentsOrderReport(payload)
        .unwrap()
        .then((data) => {
          setData((prevData) => ({
            ...prevData,
            paymentsOrderReportData: data,
          }));
        });

      fetchCustomerByTopOrderValue({
        ...payload,
        sortBy: 'purchaseValue',
        limit: 10,
        sortDirection: SortDirection.DESCENDING,
      })
        .unwrap()
        .then((data) => {
          setData((prevData) => ({
            ...prevData,
            customerByTopOrderValue: data,
          }));
        });

      fetchCustomerByBottomOrderValue({
        ...payload,
        sortBy: 'purchaseValue',
        limit: 10,
        sortDirection: SortDirection.ASCENDING,
      })
        .unwrap()
        .then((data) => {
          setData((prevData) => ({
            ...prevData,
            customerByBottomOrderValue: data,
          }));
        });
    } catch (error) {
      console.error('Error in API calls:', error);
    }
  }, [dateRange, teamMemberId]);

  useFocusEffect(
    useCallback(() => {
      if (workspaceId) {
        fetchAdditionalData();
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
      fetchAdditionalData();
      fetchSalesHomeApis();
    }
    prevDateRangeRef.current = dateRange;
  }, [dateRange]);

  useEffect(() => {
    if (isRefetch) {
      setIsLoading(true);
      fetchAdditionalData();
      fetchSalesHomeApis();
    }
  }, [isRefetch]);

  useEffect(() => {
    if (isLoading) {
      setTimeout(() => {
        setIsLoading(false);
      }, 2000);
    }
  }, [isLoading]);

  return { ...data, isLoading };
};
