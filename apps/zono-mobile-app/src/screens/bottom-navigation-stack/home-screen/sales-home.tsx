import { useFocusEffect } from '@react-navigation/native';
import {
  ConfigModule,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetConfigDetailsQuery,
  useLazyTripCheckInHistoryQuery,
  useLazyTripClockInHistoryQuery,
} from '@zonofi/seller-rtk-store';
import {
  AllCustomersChartCard,
  CustomersByOrderValueCard,
  DateRangeInString,
  SalesLeaderBoard,
  SalesMetricsCard,
} from '@zonofi/zono-app';
import moment from 'moment';
import React, { useCallback } from 'react';

interface SalesHomeProps {
  dateRange: DateRangeInString;
  isRefetch: boolean;
  openClockInModal: () => void;
}

export const SalesHome: React.FC<SalesHomeProps> = (props) => {
  const [fetchConfigDetails] = useLazyGetConfigDetailsQuery();
  const [fetchTodayClockInHistory] = useLazyTripClockInHistoryQuery();
  const [fetchTodayCheckInHistory] = useLazyTripCheckInHistoryQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);

  useFocusEffect(
    useCallback(() => {
      fetchConfigDetails({
        workspaceId,
        module: ConfigModule.FIELD_AUTOMATION,
        rollback: false,
      });
    }, [fetchConfigDetails, workspaceId])
  );

  React.useEffect(() => {
    fetchTodayClockInHistory({
      sellerWorkspaceId: workspaceId,
      teamMemberId: userData?.inviteId || '',
      startDate: moment(props.dateRange?.startDate).format('YYYY-MM-DD'),
      endDate: moment(props.dateRange?.endDate).format('YYYY-MM-DD'),
    });
  }, []);

  React.useEffect(() => {
    fetchTodayCheckInHistory({
      startDate: moment().format('YYYY-MM-DD'),
      endDate: moment().format('YYYY-MM-DD'),
      sellerWorkspaceId: workspaceId,
      isActive: true,
    });
  }, []);

  return (
    <React.Fragment>
      <SalesMetricsCard {...props} showClockinModal={props.openClockInModal} />
      <SalesLeaderBoard {...props} />
      <AllCustomersChartCard {...props} />
      <CustomersByOrderValueCard {...props} key="top" chartType={'top'} />
      <CustomersByOrderValueCard {...props} key="bottom" chartType={'bottom'} />
    </React.Fragment>
  );
};
