import {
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
}

export const useGetAttendanceHistory = ({ dateRange }: Params) => {
  const userData = useAppSelector(getUserData);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [fetchHistory, historyRes] = useLazyClockInHistoryQuery();

  React.useEffect(() => {
    fetchHistory({
      sellerWorkspaceId,
      teamMemberId: userData?.inviteId,
      startDate: moment(dateRange.startDate).format('YYY-MM-DD'),
      endDate: moment(dateRange.startDate).format('YYYY-MM-DD'),
    });
  }, [dateRange]);

  return {
    response: historyRes,
  };
};
