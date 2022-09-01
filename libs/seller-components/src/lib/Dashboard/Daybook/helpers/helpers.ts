import moment from 'moment-timezone';
import {
  DateFilterOption,
  DayFilterOption,
  PaymentMode,
  PaymentModeCode,
} from '../types/enum';

export const getMapOfPaymentsModeCode = (code: string) => {
  switch (code) {
    case PaymentModeCode.OfflineCash:
      return PaymentMode.OfflineCash;
    case PaymentModeCode.OfflineCheque:
      return PaymentMode.OfflineCheque;
    case PaymentModeCode.Online:
      return PaymentMode.Online;
    case PaymentModeCode.NetBanking:
      return PaymentMode.NetBanking;
    case PaymentModeCode.OfflineBankTransfer:
      return PaymentMode.OfflineBankTransfer;
    case PaymentModeCode.UPI:
      return PaymentMode.UPI;
    case PaymentModeCode.Wallet:
      return PaymentMode.Wallet;
    case PaymentModeCode.offlineDD:
      return PaymentMode.offlineDD;
    case PaymentModeCode.Card:
      return PaymentMode.Card;
    case PaymentModeCode.creditCard:
      return PaymentMode.creditCard;
    default:
      return null;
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
    label: DateFilterOption.Date_Range,
    dateTime: {
      startDate: null,
      endDate: null,
    },
  },
];

export const DaySelectionOptionsArray = [
  {
    label: DayFilterOption.Today,
    dateTime: {
      startDate: moment().format('DD/MM/YYYY'),
      endDate: moment().format('DD/MM/YYYY'),
    },
  },
  {
    label: DayFilterOption.Yesterday,
    dateTime: {
      startDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
      endDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: DayFilterOption.Select_Date,
    dateTime: {
      startDate: null,
      endDate: null,
    },
  },
];

export const splitStrToKeyValuePair = (searchString: string) => {
  const searchValue = searchString.split(':');
  return { [searchValue[0].trim()]: searchValue[1].trim() };
};
