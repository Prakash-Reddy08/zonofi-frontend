import moment from 'moment-timezone';
import React from 'react';
import { DaybookDateFilterOption, DayFilterOption } from '../../types/enum';
import { getFiscalDates } from '../../helpers/helpers';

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
      case DaybookDateFilterOption.Date_Range:
        setOpenDateRangePickerModal(!openDateRangePickerModal);
        break;
      case DayFilterOption.Select_Date:
        setOpenDateRangePickerModal(!openDateRangePickerModal);
        break;
      case DaybookDateFilterOption.This_Month:
        setDate({
          startDate: moment().startOf('month').format('DD/MM/YYYY').toString(),
          endDate: moment().endOf('month').format('DD/MM/YYYY').toString(),
        });
        break;
      case DaybookDateFilterOption.This_Week:
        setDate({
          startDate: moment().startOf('week').format('DD/MM/YYYY').toString(),
          endDate: moment().endOf('week').format('DD/MM/YYYY').toString(),
        });
        break;
      case DaybookDateFilterOption.Yesterday:
        setDate({
          startDate: moment().subtract(1, 'days').format('DD/MM/YYYY'),
          endDate: moment().subtract(1, 'days').format('DD/MM/YYYY'),
        });
        break;
      case DaybookDateFilterOption.Today:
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
    openDateRangePickerModal: boolean,
    isTeamCollection?: boolean
  ) => {
    switch (selectedDateId) {
      case DayFilterOption.Date_Range:
      case DayFilterOption.Select_Date:
        setOpenDateRangePickerModal(!openDateRangePickerModal);
        break;
      case DaybookDateFilterOption.Yesterday:
        updateDaybookFilterInfo(
          isTeamCollection
            ? moment().subtract(1, 'days').format('DD/MM/YYYY')
            : moment(getFiscalDates().thisFiscalStart, 'YYYY-MM-DD').format(
                'DD/MM/YYYY'
              ),
          moment().subtract(1, 'days').format('DD/MM/YYYY'),
          selectedDateId
        );
        break;
      case DaybookDateFilterOption.Today:
        updateDaybookFilterInfo(
          isTeamCollection
            ? moment().format('DD/MM/YYYY')
            : moment(getFiscalDates().thisFiscalStart, 'YYYY-MM-DD').format(
                'DD/MM/YYYY'
              ),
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
