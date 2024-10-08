import {
  ClockInHistory,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useLazyClockInHistoryQuery,
} from '@zonofi/seller-rtk-store';
import { DateRange } from '../types';
import React from 'react';
import moment from 'moment';

interface Params {
  dateRange: DateRange;
  isRefetch?: boolean;
}

export const useGetAttendanceHistory = ({ dateRange, isRefetch }: Params) => {
  const userData = useAppSelector(getUserData);
  const [data, setData] = React.useState<ClockInHistory[]>([]);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [fetchHistory, historyRes] = useLazyClockInHistoryQuery();

  const getData = () => {
    fetchHistory({
      sellerWorkspaceId,
      teamMemberId: userData?.inviteId,
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD'),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD'),
    });
  };

  React.useEffect(() => {
    if (historyRes.isSuccess) {
      const tempData = [...(historyRes.data?.records || [])];
      tempData.sort((a, b) => moment(b.date).diff(moment(a.date)));
      setData(tempData);
    }
  }, [historyRes]);

  React.useEffect(() => getData(), [dateRange]);
  React.useEffect(() => {
    if (isRefetch) {
      getData();
    }
  }, [isRefetch]);

  return {
    isLoading:
      historyRes.isUninitialized ||
      historyRes.isLoading ||
      historyRes.isFetching,
    totalRecords: historyRes.data?.totalRecords || 0,
    data,
  };
};
