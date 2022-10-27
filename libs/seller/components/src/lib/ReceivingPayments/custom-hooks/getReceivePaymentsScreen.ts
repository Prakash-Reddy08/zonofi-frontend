import moment from 'moment-timezone';
import React from 'react';
import { PaymentsDateFilterOption } from '../../Payments/types/enums';
import { getFiscalDates } from '../../DayBook/helpers/helpers';

const useReceivePaymentsPage = () => {
  const getSelectedDate = (
    selectedDateId: string,
    setOpenDateRangePickerModal: (value: React.SetStateAction<boolean>) => void,
    updateReceivePaymentsFilterInfo: (
      startDate: string,
      endDate: string,
      selecteId: string
    ) => void,
    openDateRangePickerModal: boolean
  ) => {
    switch (selectedDateId) {
      case PaymentsDateFilterOption.Date_Range:
        setOpenDateRangePickerModal(!openDateRangePickerModal);
        break;
      case PaymentsDateFilterOption.This_Year:
        updateReceivePaymentsFilterInfo(
          moment(getFiscalDates().thisFiscalStart, 'YYYY-MM-DD')
            .format('DD/MM/YYYY')
            .toString(),
          moment(getFiscalDates().thisFiscalEnd, 'YYYY-MM-DD')
            .format('DD/MM/YYYY')
            .toString(),
          selectedDateId
        );
        break;
      case PaymentsDateFilterOption.This_Quarter:
        updateReceivePaymentsFilterInfo(
          moment().startOf('quarter').format('DD/MM/YYYY').toString(),
          moment().endOf('quarter').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case PaymentsDateFilterOption.This_Month:
        updateReceivePaymentsFilterInfo(
          moment().startOf('month').format('DD/MM/YYYY').toString(),
          moment().endOf('month').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case PaymentsDateFilterOption.This_Week:
        updateReceivePaymentsFilterInfo(
          moment().startOf('week').format('DD/MM/YYYY').toString(),
          moment().endOf('week').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case PaymentsDateFilterOption.Yesterday:
        updateReceivePaymentsFilterInfo(
          moment().subtract(1, 'days').format('DD/MM/YYYY'),
          moment().subtract(1, 'days').format('DD/MM/YYYY'),
          selectedDateId
        );
        break;
      case PaymentsDateFilterOption.Today:
        updateReceivePaymentsFilterInfo(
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
  };
};

export default useReceivePaymentsPage;
