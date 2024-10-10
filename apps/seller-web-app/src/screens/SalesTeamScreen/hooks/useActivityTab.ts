import {
  ClockInHistory,
  dispatch,
  EpochScreenType,
  getEpochRangeWithScreen,
  getWorkspaceId,
  updateEpochTimeWithScreen,
  useAppSelector,
  useLazyClockInHistoryQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { activitiydata } from '../dummy-data';
import { useSearchParams } from 'react-router-dom';

export const useActivityTab = () => {
  const [params] = useSearchParams();
  const [popup, setPopup] = useState(false);
  const [modifyLocation, setModifyLocation] = useState(false);
  const [userActivityData, setUserActivityData] = useState<ClockInHistory[]>(
    []
  );
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.SALES_TEAM_ACTIVITY)
  );
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [getUserActivity, userActivityRes] = useLazyClockInHistoryQuery();
  const isSameDate = startDate.getDay() === endDate.getDay();
  const setDateSelectionRange = (val: { startDate: Date; endDate: Date }) => {
    dispatch(
      updateEpochTimeWithScreen({
        startDate: val?.startDate,
        endDate: val?.endDate,
        screen: EpochScreenType.SALES_TEAM_ACTIVITY,
      })
    );
  };

  const incrementDate = () => {
    dispatch(
      updateEpochTimeWithScreen({
        startDate: moment(startDate).add(1, 'days').toDate(),
        endDate: endDate,
        screen: EpochScreenType.SALES_TEAM_ACTIVITY,
      })
    );
  };

  const decrementDate = () => {
    dispatch(
      updateEpochTimeWithScreen({
        startDate: moment(startDate).subtract(1, 'days').toDate(),
        endDate: endDate,
        screen: EpochScreenType.SALES_TEAM_ACTIVITY,
      })
    );
  };

  const userId = params?.get('id');

  useEffect(() => {
    getUserActivity({
      sellerWorkspaceId: sellerWorkspaceId,
      teamMemberId: userId,
      startDate: moment(startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(endDate).format('YYYY-MM-DD').toString(),
    });
  }, [startDate, endDate]);

  useEffect(() => {
    if (userActivityRes.isSuccess) {
      setUserActivityData(userActivityRes.data.records);
    }
  }, [userActivityRes]);

  return {
    modifyLocation,
    activitiydata,
    isSameDate,
    popup,
    startDate,
    endDate,
    userActivityData,
    setModifyLocation,
    setPopup,
    incrementDate,
    decrementDate,
    setDateSelectionRange,
  };
};
