import moment from 'moment-timezone';
import { Colors } from '../colors';
import {
  DateFilterOption,
  PaymentInvoicesStatusParamCode,
  PaymentSummaryStatus,
} from '../types/enum';

export const getPaymentSummaryCardType = (type: string) => {
  switch (type) {
    case PaymentSummaryStatus.All_Payments:
      return {
        text: PaymentSummaryStatus.All_Payments,
        color: Colors.zonoWhite,
      };
    case PaymentSummaryStatus.OverDue:
      return {
        text: PaymentSummaryStatus.OverDue,
        color: Colors.zonoBrightRed,
      };
    case PaymentSummaryStatus.Paid:
      return {
        text: PaymentSummaryStatus.Paid,
        color: Colors.zonoChristmasGreen,
      };
    case PaymentSummaryStatus.UnPaid:
      return {
        text: PaymentSummaryStatus.UnPaid,
        color: Colors.zonoMellowYellow,
      };
    default:
      break;
  }
};

export const DateSelectionOptions = {
  Today: {
    label: DateFilterOption.Today,
    dateTime: {
      startDate: moment().format('DD/MM/YYYY'),
      endDate: moment().format('DD/MM/YYYY'),
    },
  },
  Yesterday: {
    label: DateFilterOption.Yesterday,
    dateTime: {
      startDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
      endDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
    },
  },
  Month: {
    label: DateFilterOption.This_Month,
    dateTime: {
      startDate: moment().startOf('month').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('month').format('DD/MM/YYYY').toString(),
    },
  },
  Quarter: {
    label: DateFilterOption.This_Quarter,
    dateTime: {
      startDate: moment().startOf('quarter').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('quarter').format('DD/MM/YYYY').toString(),
    },
  },
  Year: {
    label: DateFilterOption.This_Year,
    dateTime: {
      startDate: moment().startOf('year').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('year').format('DD/MM/YYYY').toString(),
    },
  },
};

export const DateSelectionOptionsArray = [
  {
    label: DateFilterOption.Today,
    dateTime: {
      startDate: moment().format('DD/MM/YYYY'),
      endDate: moment().format('DD/MM/YYYY'),
    },
  },
  {
    label: DateFilterOption.Yesterday,
    dateTime: {
      startDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
      endDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: DateFilterOption.This_Week,
    dateTime: {
      startDate: moment().startOf('week').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('week').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: DateFilterOption.This_Month,
    dateTime: {
      startDate: moment().startOf('month').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('month').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: DateFilterOption.This_Quarter,
    dateTime: {
      startDate: moment().startOf('quarter').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('quarter').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: DateFilterOption.This_Year,
    dateTime: {
      startDate: moment().startOf('year').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('year').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: DateFilterOption.Date_Range,
    dateTime: {
      startDate: null,
      endDate: null,
    },
  },
];

export const getFitlerSelectionOptionQueryParamCode = (
  summaryStatus: string,
  statusToQueryCode?: boolean,
) => {
  if (statusToQueryCode) {
    switch (summaryStatus) {
      case PaymentSummaryStatus.All_Payments:
        return '';
      case PaymentSummaryStatus.OverDue:
        return 'OD';
      case PaymentSummaryStatus.Paid:
        return 'PD';
      case PaymentSummaryStatus.UnPaid:
        return 'UD';
      default:
        return '';
    }
  } else {
    switch (summaryStatus) {
      case PaymentInvoicesStatusParamCode.All_Payments:
        return PaymentSummaryStatus.Default;
      case PaymentInvoicesStatusParamCode.Pending:
        return PaymentSummaryStatus.UnPaid;
      case PaymentInvoicesStatusParamCode.PartiallyPaid:
        return PaymentSummaryStatus.PartiallyPaid;
      case PaymentInvoicesStatusParamCode.Paid:
        return PaymentSummaryStatus.Paid;
      case PaymentInvoicesStatusParamCode.OverDue:
        return PaymentSummaryStatus.OverDue;
      case PaymentInvoicesStatusParamCode.Cancelled:
        return PaymentSummaryStatus.Cancelled;
      default:
        return PaymentSummaryStatus.Default;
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
      return PaymentSummaryStatus.All_Payments;
    case 'paid':
      return PaymentSummaryStatus.Paid;
    case 'unPaid':
      return PaymentSummaryStatus.UnPaid;
    case 'overDue':
      return PaymentSummaryStatus.OverDue;
    default:
      break;
    // return PaymentSummaryStatus.All_Payments;
  }
};

export const mapSummaryStatusToInitialId = (summaryStatus: string) => {
  switch (summaryStatus) {
    case PaymentSummaryStatus.All_Payments:
      return 'all';
    case PaymentSummaryStatus.Paid:
      return 'paid';
    case PaymentSummaryStatus.UnPaid:
      return 'unPaid';
    case PaymentSummaryStatus.OverDue:
      return 'overDue';
    default:
      break;
    // return PaymentSummaryStatus.All_Payments;
  }
};
