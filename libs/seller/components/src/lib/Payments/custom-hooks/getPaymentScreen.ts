import moment from 'moment-timezone';
import React from 'react';
import { mapSummaryStatusToInitialIdPayment } from '../helpers';
import { PaymentsDateFilterOption } from '../types/enums';
import { getFiscalDates } from '../../Home/helpers';

const usePaymentPage = () => {
  const previosPage = (
    pageNo: number,
    setPageNo: (value: React.SetStateAction<number>) => void
  ) => {
    if (pageNo > 1) {
      setPageNo(pageNo - 1);
    }
  };

  const nextPage = (
    pageNo: number,
    pageLimit: number,
    setPageNo: (value: React.SetStateAction<number>) => void
  ) => {
    if (pageNo < pageLimit) {
      setPageNo(pageNo + 1);
    }
  };

  const getSelectedDate = (
    selectedDateId: string,
    setOpenDateRangePickerModal: (value: React.SetStateAction<boolean>) => void,
    updatePaymentsFilterInfo: (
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
      case PaymentsDateFilterOption.This_Month:
        updatePaymentsFilterInfo(
          moment().startOf('month').format('DD/MM/YYYY').toString(),
          moment().endOf('month').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case PaymentsDateFilterOption.This_Quarter:
        updatePaymentsFilterInfo(
          moment().startOf('quarter').format('DD/MM/YYYY').toString(),
          moment().endOf('quarter').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case PaymentsDateFilterOption.This_Year:
        updatePaymentsFilterInfo(
          moment(getFiscalDates().thisFiscalStart, 'YYYY-MM-DD').format(
            'DD/MM/YYYY'
          ),
          moment(getFiscalDates().thisFiscalEnd, 'YYYY-MM-DD').format(
            'DD/MM/YYYY'
          ),
          selectedDateId
        );
        break;
      case PaymentsDateFilterOption.This_Week:
        updatePaymentsFilterInfo(
          moment().startOf('week').format('DD/MM/YYYY').toString(),
          moment().endOf('week').format('DD/MM/YYYY').toString(),
          selectedDateId
        );
        break;
      case PaymentsDateFilterOption.Yesterday:
        updatePaymentsFilterInfo(
          moment().subtract(1, 'days').format('DD/MM/YYYY'),
          moment().subtract(1, 'days').format('DD/MM/YYYY'),
          selectedDateId
        );
        break;
      case PaymentsDateFilterOption.Today:
        updatePaymentsFilterInfo(
          moment().format('DD/MM/YYYY'),
          moment().format('DD/MM/YYYY'),
          selectedDateId
        );
        break;
      default:
        break;
    }
  };

  const navigateToFilterPathName = (
    paymentStatus: string,
    startDate: string,
    endDate: string,
    linkTo: (path: string) => void,
    selectedId: string
  ) => {
    console.log('navigateToFilter', startDate, endDate);
    const dateString = `?startDate=${moment(startDate, 'DDMMYYYY').format(
      'DDMMYYYY'
    )}&endDate=${moment(endDate, 'DDMMYYYY').format(
      'DDMMYYYY'
    )}&labelId=${selectedId}`;
    const initialId = mapSummaryStatusToInitialIdPayment(paymentStatus);
    window.history.pushState(
      {},
      '',
      `/admin/payments/invoices/${initialId}${dateString}`
    );
  };
  return {
    previosPage,
    nextPage,
    getSelectedDate,
    navigateToFilterPathName,
  };
};

export default usePaymentPage;
