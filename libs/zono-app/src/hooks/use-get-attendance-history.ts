import {
  AttendanceRecord,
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
  const [data, setData] = React.useState<AttendanceRecord[]>([]);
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
      const records = [...(historyRes.data?.records || [])];
      const tempData = [
        ...(records.flatMap((item) => {
          const dayActivities = [...(item.dayActivity || [])];
          const currentActivities = dayActivities.sort((a, b) =>
            moment(b.clockIn, 'hh:mm:ss').diff(moment(a.clockIn, 'hh:mm:ss'))
          );

          return currentActivities.map((activity) => ({
            ...activity,
            date: item.date,
            totalWorkingHours: item.totalWorkingHours,
          }));
        }) || []),
      ];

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
  console.log('data => ', data, historyRes);
  return {
    isLoading:
      historyRes.isUninitialized ||
      historyRes.isLoading ||
      historyRes.isFetching,
    totalRecords: data?.length || 0,
    data,
  };
};
