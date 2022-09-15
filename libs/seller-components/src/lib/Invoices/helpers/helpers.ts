// @ts-nocheck

import moment from 'moment-timezone';
import { Colors } from '../colors';
import {
  InvoicesDateFilterOption,
  PaymentInvoicesStatusParamCode,
  InvoicePaymentSummaryStatus,
} from '../types/enum';

export const getPaymentSummaryCardType = (type: string) => {
  switch (type) {
    case InvoicePaymentSummaryStatus.All_Payments:
      return {
        text: InvoicePaymentSummaryStatus.All_Payments,
        color: Colors.zonoWhite,
      };
    case InvoicePaymentSummaryStatus.OverDue:
      return {
        text: InvoicePaymentSummaryStatus.OverDue,
        color: Colors.zonoBrightRed,
      };
    case InvoicePaymentSummaryStatus.Paid:
      return {
        text: InvoicePaymentSummaryStatus.Paid,
        color: Colors.zonoChristmasGreen,
      };
    case InvoicePaymentSummaryStatus.UnPaid:
      return {
        text: InvoicePaymentSummaryStatus.UnPaid,
        color: Colors.zonoMellowYellow,
      };
    default:
      break;
  }
};

export const DateSelectionOptions = {
  Today: {
    label: InvoicesDateFilterOption.Today,
    dateTime: {
      startDate: moment().format('DD/MM/YYYY'),
      endDate: moment().format('DD/MM/YYYY'),
    },
  },
  Yesterday: {
    label: InvoicesDateFilterOption.Yesterday,
    dateTime: {
      startDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
      endDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
    },
  },
  Month: {
    label: InvoicesDateFilterOption.This_Month,
    dateTime: {
      startDate: moment().startOf('month').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('month').format('DD/MM/YYYY').toString(),
    },
  },
  Quarter: {
    label: InvoicesDateFilterOption.This_Quarter,
    dateTime: {
      startDate: moment().startOf('quarter').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('quarter').format('DD/MM/YYYY').toString(),
    },
  },
  Year: {
    label: InvoicesDateFilterOption.This_Year,
    dateTime: {
      startDate: moment().startOf('year').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('year').format('DD/MM/YYYY').toString(),
    },
  },
};

export const DateSelectionOptionsArray = [
  {
    label: InvoicesDateFilterOption.Today,
    dateTime: {
      startDate: moment().format('DD/MM/YYYY'),
      endDate: moment().format('DD/MM/YYYY'),
    },
  },
  {
    label: InvoicesDateFilterOption.Yesterday,
    dateTime: {
      startDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
      endDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: InvoicesDateFilterOption.This_Week,
    dateTime: {
      startDate: moment().startOf('week').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('week').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: InvoicesDateFilterOption.This_Month,
    dateTime: {
      startDate: moment().startOf('month').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('month').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: InvoicesDateFilterOption.This_Quarter,
    dateTime: {
      startDate: moment().startOf('quarter').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('quarter').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: InvoicesDateFilterOption.This_Year,
    dateTime: {
      startDate: moment().startOf('year').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('year').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: InvoicesDateFilterOption.Date_Range,
    dateTime: {
      startDate: null,
      endDate: null,
    },
  },
];

export const getFitlerSelectionOptionQueryParamCode = (
  summaryStatus: string,
  statusToQueryCode?: boolean
) => {
  if (statusToQueryCode) {
    switch (summaryStatus) {
      case InvoicePaymentSummaryStatus.All_Payments:
        return '';
      case InvoicePaymentSummaryStatus.OverDue:
        return 'OD';
      case InvoicePaymentSummaryStatus.Paid:
        return 'PD';
      case InvoicePaymentSummaryStatus.UnPaid:
        return 'UD';
      default:
        return '';
    }
  } else {
    switch (summaryStatus) {
      case PaymentInvoicesStatusParamCode.All_Payments:
        return InvoicePaymentSummaryStatus.Default;
      case PaymentInvoicesStatusParamCode.Pending:
        return InvoicePaymentSummaryStatus.UnPaid;
      case PaymentInvoicesStatusParamCode.PartiallyPaid:
        return InvoicePaymentSummaryStatus.PartiallyPaid;
      case PaymentInvoicesStatusParamCode.Paid:
        return InvoicePaymentSummaryStatus.Paid;
      case PaymentInvoicesStatusParamCode.OverDue:
        return InvoicePaymentSummaryStatus.OverDue;
      case PaymentInvoicesStatusParamCode.Cancelled:
        return InvoicePaymentSummaryStatus.Cancelled;
      default:
        return InvoicePaymentSummaryStatus.Default;
    }
  }
};

export const splitStrToKeyValuePair = (searchString: string) => {
  const searchValue = searchString.split(':');
  return { [searchValue[0].trim()]: searchValue[1].trim() };
};

export const mapInitialIdToSummaryStatus = (initialSelectedId) => {
  switch (initialSelectedId) {
    case 'all':
      return InvoicePaymentSummaryStatus.All_Payments;
    case 'paid':
      return InvoicePaymentSummaryStatus.Paid;
    case 'unPaid':
      return InvoicePaymentSummaryStatus.UnPaid;
    case 'overDue':
      return InvoicePaymentSummaryStatus.OverDue;
    default:
      break;
    // return InvoicePaymentSummaryStatus.All_Payments;
  }
};

export const mapSummaryStatusToInitialId = (summaryStatus: string) => {
  switch (summaryStatus) {
    case InvoicePaymentSummaryStatus.All_Payments:
      return 'all';
    case InvoicePaymentSummaryStatus.Paid:
      return 'paid';
    case InvoicePaymentSummaryStatus.UnPaid:
      return 'unPaid';
    case InvoicePaymentSummaryStatus.OverDue:
      return 'overDue';
    default:
      break;
    // return InvoicePaymentSummaryStatus.All_Payments;
  }
};
