//Todo
import moment from 'moment-timezone';
import React from 'react';
import { DateFilterOption } from '../../enum';

const useDashboardPage = (date: { startDate: string; endDate: string }) => {
  const getSelectedDate = (
    selectedDateId: string,
    setOpenDateRangePickerModal: (value: React.SetStateAction<boolean>) => void,
    setDate: (
      value: React.SetStateAction<{
        startDate: string;
        endDate: string;
      }>
    ) => void,
    openDateRangePickerModal: boolean,
    thisYear: any
  ) => {
    switch (selectedDateId) {
      case DateFilterOption.Date_Range:
        setOpenDateRangePickerModal(!openDateRangePickerModal);
        break;
      case DateFilterOption.This_Month:
        setDate({
          startDate: moment().startOf('month').format('DD/MM/YYYY').toString(),
          endDate: moment().endOf('month').format('DD/MM/YYYY').toString(),
        });
        break;
      case DateFilterOption.This_Quarter:
        setDate({
          startDate: moment()
            .startOf('quarter')
            .format('DD/MM/YYYY')
            .toString(),
          endDate: moment().endOf('quarter').format('DD/MM/YYYY').toString(),
        });
        break;
      case DateFilterOption.This_Year:
        setDate({
          startDate: moment()
            .set({ year: thisYear.startYear, month: 3 })
            .startOf('month')
            .format('DD/MM/YYYY')
            .toString(),
          endDate: moment()
            .set({ year: thisYear.endYear, month: 2 })
            .endOf('month')
            .format('DD/MM/YYYY')
            .toString(),
        });
        break;
      case DateFilterOption.This_Week:
        setDate({
          startDate: moment().startOf('week').format('DD/MM/YYYY').toString(),
          endDate: moment().endOf('week').format('DD/MM/YYYY').toString(),
        });
        break;
      case DateFilterOption.Yesterday:
        setDate({
          startDate: moment().subtract(1, 'days').format('DD/MM/YYYY'),
          endDate: moment().subtract(1, 'days').format('DD/MM/YYYY'),
        });
        break;
      case DateFilterOption.Today:
        setDate({
          startDate: moment().format('DD/MM/YYYY'),
          endDate: moment().format('DD/MM/YYYY'),
        });
        break;
      default:
        break;
    }
  };
  return {
    getSelectedDate,
  };
};

export default useDashboardPage;
