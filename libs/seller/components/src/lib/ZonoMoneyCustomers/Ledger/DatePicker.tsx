// @ts-nocheck
import React from 'react';
import { dispatch } from '@zonofi/seller-rtk-store';
import { InvoicesDateFilterOption } from '../../Invoices';
//todo
import moment from 'moment-timezone';
import { TransactionTypes } from '../types/enums';

export const getSelectedDate = (
  selectedDateId,
  setOpenDateRangePickerModal,
  setDate,
  openDateRangePickerModal,
  dispatchInformation
) => {
  switch (selectedDateId) {
    case InvoicesDateFilterOption.Date_Range:
      setOpenDateRangePickerModal(!openDateRangePickerModal);
      break;
    case InvoicesDateFilterOption.This_Month:
      const month = {
        startDate: moment().startOf('month').format('YYYY-MM-DD').toString(),
        endDate: moment().endOf('month').format('YYYY-MM-DD').toString(),
        type: 'This Month',
      };
      dispatch(dispatchInformation(month));
      setDate({
        startDate: moment().startOf('month').format('YYYY-MM-DD').toString(),
        endDate: moment().endOf('month').format('YYYY-MM-DD').toString(),
      });
      break;
    case InvoicesDateFilterOption.This_Quarter:
      const quarter = {
        startDate: moment().startOf('quarter').format('YYYY-MM-DD').toString(),
        endDate: moment().endOf('quarter').format('YYYY-MM-DD').toString(),
        type: 'This Quarter',
      };

      dispatch(dispatchInformation(quarter));
      setDate({
        startDate: moment().startOf('quarter').format('YYYY-MM-DD').toString(),
        endDate: moment().endOf('quarter').format('YYYY-MM-DD').toString(),
      });
      break;
    case InvoicesDateFilterOption.This_Year:
      const year = {
        startDate: getCurrentFinancialYearDates().thisFiscalStart,
        endDate: getCurrentFinancialYearDates().thisFiscalEnd,
        type: 'This Year',
      };
      dispatch(dispatchInformation(year));
      setDate({
        startDate: moment().startOf('year').format('YYYY-MM-DD').toString(),
        endDate: moment().endOf('year').format('YYYY-MM-DD').toString(),
      });
      break;
    case InvoicesDateFilterOption.This_Week:
      const week = {
        startDate: moment().startOf('week').format('YYYY-MM-DD').toString(),
        endDate: moment().endOf('week').format('YYYY-MM-DD').toString(),
        type: 'This Week',
      };
      dispatch(dispatchInformation(week));
      setDate({
        startDate: moment().startOf('week').format('YYYY-MM-DD').toString(),
        endDate: moment().endOf('week').format('YYYY-MM-DD').toString(),
      });
      break;
    case InvoicesDateFilterOption.Yesterday:
      const days = {
        startDate: moment().subtract(1, 'day').format('YYYY-MM-DD').toString(),
        endDate: moment().subtract(1, 'day').format('YYYY-MM-DD').toString(),
        type: 'Yesterday',
      };

      dispatch(dispatchInformation(days));
      setDate({
        startDate: moment().subtract(1, 'day').format('YYYY-MM-DD'),
        endDate: moment().subtract(1, 'day').format('YYYY-MM-DD'),
      });
      break;
    case InvoicesDateFilterOption.Today:
      const today = {
        startDate: moment().startOf().format('YYYY-MM-DD').toString(),
        endDate: moment().endOf().format('YYYY-MM-DD').toString(),
        type: 'Today',
      };
      dispatch(dispatchInformation(today));
      setDate({
        startDate: moment().format('YYYY-MM-DD'),
        endDate: moment().format('YYYY-MM-DD'),
      });
      break;
    default:
      break;
  }
};

const getCurrentFinancialYearDates = () => {
  let thisFiscalStart = '',
    thisFiscalEnd = '';

  if (moment().quarter() >= 2) {
    thisFiscalStart = moment()
      .month('April')
      .startOf('month')
      .format('YYYY-MM-DD');

    thisFiscalEnd = moment()
      .add(1, 'year')
      .month('March')
      .endOf('month')
      .format('YYYY-MM-DD');
  } else {
    thisFiscalStart = moment()
      .subtract(1, 'year')
      .month('April')
      .startOf('month')
      .format('YYYY-MM-DD');

    thisFiscalEnd = moment().month('March').endOf('month').format('YYYY-MM-DD');
  }

  return {
    thisFiscalStart,
    thisFiscalEnd,
  };
};

export const getTransactionType = (type) => {
  switch (type) {
    case TransactionTypes.INVOICE:
      return 'invoice';

    case TransactionTypes.PAYMENT:
      return 'Payment';

    case TransactionTypes.CREDIT_NOTE:
      return 'Credit Note';

    case TransactionTypes.DEBIT_NOTE:
      return 'Debite Note';

    default:
      break;
  }
};
export const getTransactionTypeEnum = (type) => {
  switch (type) {
    case 'Payment':
      return TransactionTypes.PAYMENT;

    case 'Invoice':
      return TransactionTypes.INVOICE;

    case 'Credit Note':
      return TransactionTypes.CREDIT_NOTE;

    case 'Debit Note':
      return TransactionTypes.DEBIT_NOTE;

    case 'All':
      return 'All';

    default:
      break;
  }
};
