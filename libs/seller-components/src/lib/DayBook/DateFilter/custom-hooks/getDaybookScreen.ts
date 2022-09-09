//Todo
import moment from 'moment-timezone';
import React from 'react';
import { DateFilterOption, DayFilterOption } from '../../types/enum';

const useDaybookPage = (date: { startDate: string; endDate: string }) => {
  const getSelectedDate = (
    selectedDateId: string,
    setOpenDateRangePickerModal: (value: React.SetStateAction<boolean>) => void,
    setDate: (
      value: React.SetStateAction<{
        startDate: string;
        endDate: string;
      }>
    ) => void,
    openDateRangePickerModal: boolean
  ) => {
    switch (selectedDateId) {
      case DateFilterOption.Date_Range:
        setOpenDateRangePickerModal(!openDateRangePickerModal);
        break;
      case DayFilterOption.Select_Date:
        setOpenDateRangePickerModal(!openDateRangePickerModal);
        break;
      case DateFilterOption.This_Month:
        setDate({
          startDate: moment().startOf('month').format('DD/MM/YYYY').toString(),
          endDate: moment().endOf('month').format('DD/MM/YYYY').toString(),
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

  const getDateFilter = (
    selectedDateId: string,
    setOpenDateRangePickerModal: (value: React.SetStateAction<boolean>) => void,
    updateDaybookFilterInfo: (
      startDate: string,
      endDate: string,
      selectedId: string
    ) => void,
    openDateRangePickerModal: boolean
  ) => {
    switch (selectedDateId) {
      case DayFilterOption.Select_Date:
        setOpenDateRangePickerModal(!openDateRangePickerModal);
        break;
      case DateFilterOption.Yesterday:
        updateDaybookFilterInfo(
          moment().subtract(1, 'days').format('DD/MM/YYYY'),
          moment().subtract(1, 'days').format('DD/MM/YYYY'),
          selectedDateId
        );
        break;
      case DateFilterOption.Today:
        updateDaybookFilterInfo(
          moment().format('DD/MM/YYYY'),
          moment().format('DD/MM/YYYY'),
          selectedDateId
        );
        break;
      default:
        break;
    }
  };
  return {
    getSelectedDate,
    getDateFilter,
  };
};

export default useDaybookPage;
