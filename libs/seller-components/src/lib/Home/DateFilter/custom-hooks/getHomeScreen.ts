//Todo
import moment from 'moment-timezone';
import React from 'react';
import { HomeDateFilterOption, HomeDayFilterOption } from '../../types/enum';

const useHomePage = (date: { startDate: string; endDate: string }) => {
  const getSelectedDate = (
    selectedDateId: string,
    setOpenDateRangePickerModal: (value: React.SetStateAction<boolean>) => void,
    // setDate: (
    //   value: React.SetStateAction<{
    //     startDate: string;
    //     endDate: string;
    //   }>,
    // ) => void,
    updateHomeFilterInfo: (
      startDate: string,
      endDate: string,
      selecteId: string
    ) => void,
    openDateRangePickerModal: boolean,
    currentFY: any
  ) => {
    switch (selectedDateId) {
      case HomeDateFilterOption.Date_Range:
        setOpenDateRangePickerModal(!openDateRangePickerModal);
        break;
      case HomeDayFilterOption.Select_Date:
        setOpenDateRangePickerModal(!openDateRangePickerModal);
        break;
      case HomeDateFilterOption.This_Month:
        updateHomeFilterInfo(
          moment().startOf('month').format('DD/MM/YYYY').toString(),
          moment().endOf('month').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case HomeDateFilterOption.This_Quarter:
        updateHomeFilterInfo(
          moment().startOf('quarter').format('DD/MM/YYYY').toString(),
          moment().endOf('quarter').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case HomeDateFilterOption.This_Year:
        updateHomeFilterInfo(
          moment()
            .set({ year: currentFY.startYear, month: 3 })
            .startOf('month')
            .format('DD/MM/YYYY')
            .toString(),
          moment()
            .set({ year: currentFY.endYear, month: 2 })
            .endOf('month')
            .format('DD/MM/YYYY')
            .toString(),
          selectedDateId
        );
        break;
      case HomeDateFilterOption.This_Week:
        updateHomeFilterInfo(
          moment().startOf('week').format('DD/MM/YYYY').toString(),
          moment().endOf('week').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case HomeDateFilterOption.Yesterday:
        updateHomeFilterInfo(
          moment().subtract(1, 'days').format('DD/MM/YYYY'),
          moment().subtract(1, 'days').format('DD/MM/YYYY'),
          selectedDateId
        );
        break;
      case HomeDateFilterOption.Today:
        updateHomeFilterInfo(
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
    getSelectedDate
  };
};

export default useHomePage;
