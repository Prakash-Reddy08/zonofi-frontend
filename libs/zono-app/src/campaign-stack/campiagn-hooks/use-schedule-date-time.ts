import { useState, useCallback } from 'react';
import moment from 'moment';
import { formatDateTime, formatTo12Hour } from '../../helpers';
import { Strings } from '../../locales';

export const useScheduleDateTime = () => {
  const [schedule, setSchedule] = useState({
    startDate: undefined,
    endDate: undefined,
    startTime: '',
    endTime: '',
  });

  const [modalState, setModalState] = useState({
    isDateModalVisible: false,
    isTimeModalVisible: false,
    isStart: true,
  });

  const toggleDateModal = useCallback((isStart: boolean) => {
    setModalState((prev) => ({
      ...prev,
      isDateModalVisible: !prev.isDateModalVisible,
      isStart,
    }));
  }, []);

  const toggleTimeModal = useCallback((isStart: boolean) => {
    setModalState((prev) => ({
      ...prev,
      isTimeModalVisible: !prev.isTimeModalVisible,
      isStart,
    }));
  }, []);

  const onConfirmDate = useCallback(
    ({ date }) => {
      setModalState((prev) => ({ ...prev, isDateModalVisible: false }));
      setSchedule((prev) => ({
        ...prev,
        [modalState.isStart ? 'startDate' : 'endDate']: date,
      }));
    },
    [modalState.isStart],
  );

  const onConfirmTime = useCallback(
    ({ hours, minutes }: { hours: number; minutes: number }) => {
      setModalState((prev) => ({ ...prev, isTimeModalVisible: false }));
      const timeIn24Hour = `${hours}:${minutes < 10 ? `0${minutes}` : minutes}`;
      const formattedTime = formatTo12Hour(timeIn24Hour);
      setSchedule((prev) => ({
        ...prev,
        [modalState.isStart ? 'startTime' : 'endTime']: formattedTime,
      }));
    },
    [modalState.isStart],
  );

  const validateSchedule = () => {
    const startDate_Time = formatDateTime(
      schedule.startDate,
      schedule.startTime,
    );
    const endDate_Time = formatDateTime(schedule.endDate, schedule.endTime);
    const currentTime = moment();

    if (moment(startDate_Time).isBefore(currentTime, 'minute')) {
      return Strings.START_CURRENT_TIME_ERROR;
    }

    if (moment(endDate_Time).isBefore(moment(startDate_Time))) {
      return Strings.END_START_DATE_ERROR;
    }

    return '';
  };

  const errorMessage = validateSchedule();

  return {
    schedule,
    modalState,
    toggleDateModal,
    toggleTimeModal,
    onConfirmDate,
    onConfirmTime,
    errorMessage,
    setSchedule,
    setModalState,
  };
};
