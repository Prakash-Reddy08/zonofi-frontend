import moment from 'moment-timezone';
import { DashboardColors } from './colors';
import {
  DateFilterOption,
  SummaryStatus,
  DashboardPaymentMode,
  DashboardPaymentModeCode,
  DashboardInvoiceAging,
  DashboardInvoiceAgingCode,
  DateFilter,
} from './enum';

//@ts-ignore
export const getSummaryCardType = (type: string) => {
  switch (type) {
    case SummaryStatus.All_Payments:
      return {
        text: SummaryStatus.All_Payments,
        color: DashboardColors.zonoWhite,
      };
    case SummaryStatus.OverDue:
      return {
        text: SummaryStatus.OverDue,
        color: DashboardColors.zonoBrightRed,
      };
    case SummaryStatus.Paid:
      return {
        text: SummaryStatus.Paid,
        color: DashboardColors.zonoChristmasGreen,
      };
    case SummaryStatus.UnPaid:
      return {
        text: SummaryStatus.UnPaid,
        color: DashboardColors.zonoMellowYellow,
      };
    default:
      break;
  }
};

export const getMapOfPaymentsModeCode = (code: string) => {
  switch (code) {
    case DashboardPaymentModeCode.OfflineCash:
      return DashboardPaymentMode.OfflineCash;
    case DashboardPaymentModeCode.OfflineCheque:
      return DashboardPaymentMode.OfflineCheque;
    case DashboardPaymentModeCode.Online:
      return DashboardPaymentMode.Online;
    case DashboardPaymentModeCode.NetBanking:
      return DashboardPaymentMode.NetBanking;
    case DashboardPaymentModeCode.OfflineBankTransfer:
      return DashboardPaymentMode.OfflineBankTransfer;
    case DashboardPaymentModeCode.UPI:
      return DashboardPaymentMode.UPI;
    case DashboardPaymentModeCode.Wallet:
      return DashboardPaymentMode.Wallet;
    case DashboardPaymentModeCode.offlineDD:
      return DashboardPaymentMode.offlineDD;
    case DashboardPaymentModeCode.Card:
      return DashboardPaymentMode.Card;
    case DashboardPaymentModeCode.creditCard:
      return DashboardPaymentMode.creditCard;
      case DashboardPaymentModeCode.CreditNote:
        return DashboardPaymentMode.CreditNote;
    default:
      return null;
  }
};

export const getMapOfInvoiceAgingCode = (code: string) => {
  switch (code) {
    case DashboardInvoiceAgingCode.NO_DUE:
      return DashboardInvoiceAging.NO_DUE;
    case DashboardInvoiceAgingCode.ZERO_TO_FIFTEEN:
      return DashboardInvoiceAging.ZERO_TO_FIFTEEN;
    case DashboardInvoiceAgingCode.FIFTEEN_TO_THIRTY:
      return DashboardInvoiceAging.FIFTEEN_TO_THIRTY;
    case DashboardInvoiceAgingCode.GREATER_THAN_THIRTY:
      return DashboardInvoiceAging.GREATER_THAN_THIRTY;
    default:
      return null;
  }
};

export const DashboardDateSelectionOptions = {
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
  // {
  //   label: DateFilterOption.This_Quarter,
  //   dateTime: {
  //     startDate: moment().startOf('quarter').format('DD/MM/YYYY').toString(),
  //     endDate: moment().endOf('quarter').format('DD/MM/YYYY').toString(),
  //   },
  // },
  // {
  //   label: DateFilterOption.This_Year,
  //   dateTime: {
  //     startDate: moment().startOf('year').format('DD/MM/YYYY').toString(),
  //     endDate: moment().endOf('year').format('DD/MM/YYYY').toString(),
  //   },
  // },
  {
    label: DateFilterOption.Date_Range,
    dateTime: {
      startDate: null,
      endDate: null,
    },
  },
];

export const ReportsDateSelectionOptionsArray = [
  {
    label: DateFilter.This_Week,
    dateTime: {
      startDate: new Date(moment().subtract(7, 'days').format('YYYY-MM-DD')),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    },
  },
  {
    label: DateFilter.Last_Week,
    dateTime: {
      startDate: new Date(moment().subtract(14, 'days').format('YYYY-MM-DD')),
      endDate: new Date(moment().subtract(7, 'days').format('YYYY-MM-DD')),
    },
  },
  {
    label: DateFilter.This_Month,
    dateTime: {
      startDate: new Date(moment().subtract(1, 'months').format('YYYY-MM-DD')),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    },
  },
  {
    label: DateFilter.Last_Month,
    dateTime: {
      startDate: new Date(moment().subtract(2, 'months').format('YYYY-MM-DD')),
      endDate: new Date(moment().subtract(1, 'months').format('YYYY-MM-DD')),
    },
  },
  {
    label: DateFilter.Last_Three_Months,
    dateTime: {
      startDate: new Date(moment().subtract(3, 'months').format('YYYY-MM-DD')),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    },
  },
  {
    label: DateFilter.Last_SIX_Months,
    dateTime: {
      startDate: new Date(moment().subtract(6, 'months').format('YYYY-MM-DD')),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    },
  },

  {
    label: DateFilter.This_Year,
    dateTime: {
      startDate: new Date(
        moment().subtract(365, 'days').format('YYYY-MM-DD')
      ),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    },
  },
  {
    label: DateFilter.Last_Year,
    dateTime: {
      startDate: new Date(
        moment().subtract(730, 'days').format('YYYY-MM-DD')
      ),
      endDate: new Date(moment().subtract(365, 'days').format('YYYY-MM-DD')),
    },
  },
];


export const  CFAReportsDateSelectionOptionsArray = [
  {
    label: DateFilter.TODAY,
    dateTime: {
      startDate: new Date(moment().subtract(1, 'days').format('YYYY-MM-DD')),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    },
  },
  {
    label: DateFilter.This_Week,
    dateTime: {
      startDate: new Date(moment().subtract(7, 'days').format('YYYY-MM-DD')),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    },
  },
  {
    label: DateFilter.Last_Week,
    dateTime: {
      startDate: new Date(moment().subtract(14, 'days').format('YYYY-MM-DD')),
      endDate: new Date(moment().subtract(7, 'days').format('YYYY-MM-DD')),
    },
  },
  {
    label: DateFilter.This_Month,
    dateTime: {
      startDate: new Date(moment().subtract(1, 'months').format('YYYY-MM-DD')),
      endDate: new Date(moment().format('YYYY-MM-DD')),
    },
  },
  {
    label: DateFilter.Last_Month,
    dateTime: {
      startDate: new Date(moment().subtract(2, 'months').format('YYYY-MM-DD')),
      endDate: new Date(moment().subtract(1, 'months').format('YYYY-MM-DD')),
    },
  },
]

export const splitStrToKeyValuePair = (searchString: string) => {
  const searchValue = searchString.split(':');
  return { [searchValue[0].trim()]: searchValue[1].trim() };
};

//@ts-ignore
export const mapInitialIdToSummaryStatus = (initialSelectedId) => {
  switch (initialSelectedId) {
    case 'all':
      return SummaryStatus.All_Payments;
    case 'paid':
      return SummaryStatus.Paid;
    case 'unPaid':
      return SummaryStatus.UnPaid;
    case 'overDue':
      return SummaryStatus.OverDue;
    default:
      break;
  }
};

//@ts-ignore
export const mapSummaryStatusToInitialId = (summaryStatus: string) => {
  switch (summaryStatus) {
    case SummaryStatus.All_Payments:
      return 'all';
    case SummaryStatus.Paid:
      return 'paid';
    case SummaryStatus.UnPaid:
      return 'unPaid';
    case SummaryStatus.OverDue:
      return 'overDue';
    default:
      break;
  }
};

export const PaymentType = [
  {
    key: 'OFLN',
    value: 'Offline',
  },
  {
    key: 'ONLN',
    value: 'Online',
  },
];
