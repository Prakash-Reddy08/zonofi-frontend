import {
  dispatch,
  EpochScreenType,
  getEpochRangeWithScreen,
  updateEpochTimeWithScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { useState } from 'react';
import { activitiydata } from '../dummy-data';

export const useActivityTab = () => {
  const [popup, setPopup] = useState(false);
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.SALES_TEAM_ACTIVITY)
  );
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

  return {
    activitiydata,
    isSameDate,
    popup,
    startDate,
    endDate,
    setPopup,
    incrementDate,
    decrementDate,
    setDateSelectionRange,
  };
};
