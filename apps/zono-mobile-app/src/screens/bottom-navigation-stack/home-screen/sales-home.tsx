import { useFocusEffect } from '@react-navigation/native';
import {
  ConfigModule,
  getActiveVisitId,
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
import { isEmpty } from 'lodash';
import moment from 'moment';
import React, { useCallback } from 'react';

interface SalesHomeProps {
  dateRange: DateRangeInString;
  isRefetch: boolean;
  openClockInModal: () => void;
  showActiveCheckinModal: () => void;
}

export const SalesHome: React.FC<SalesHomeProps> = (props) => {
  const [fetchConfigDetails] = useLazyGetConfigDetailsQuery();
  const [fetchTodayClockInHistory] = useLazyTripClockInHistoryQuery();
  const [fetchTodayCheckInHistory] = useLazyTripCheckInHistoryQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const currentVisitId = useAppSelector(getActiveVisitId);

  const showClockinModal = () => {
    if (currentVisitId) props.showActiveCheckinModal();
    else props.openClockInModal();
  };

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
      isActive: true,
    })
      .unwrap()
      .then((response) => {
        if (isEmpty(response.records)) {
          fetchTodayClockInHistory({
            sellerWorkspaceId: workspaceId,
            teamMemberId: userData?.inviteId || '',
            startDate: moment().format('YYYY-MM-DD'),
            endDate: moment().format('YYYY-MM-DD'),
            isToday: true,
          });
        }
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
      <SalesMetricsCard {...props} showClockinModal={showClockinModal} />
      <SalesLeaderBoard {...props} />
      <AllCustomersChartCard {...props} />
      <CustomersByOrderValueCard {...props} key="top" chartType={'top'} />
      <CustomersByOrderValueCard {...props} key="bottom" chartType={'bottom'} />
    </React.Fragment>
  );
};
