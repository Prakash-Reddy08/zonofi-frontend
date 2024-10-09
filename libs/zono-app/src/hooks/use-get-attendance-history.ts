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
  isRefetch?: boolean;
}

export const useGetAttendanceHistory = ({ dateRange, isRefetch }: Params) => {
  const userData = useAppSelector(getUserData);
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

  React.useEffect(() => getData(), [dateRange]);
  React.useEffect(() => getData(), [isRefetch]);

  return {
    response: historyRes,
  };
};
