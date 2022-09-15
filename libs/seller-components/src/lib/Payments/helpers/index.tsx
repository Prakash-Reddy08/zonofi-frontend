//@ts-nocheck

import React from 'react';
import successTick from '../../../Assets/success_tick.svg';
import unpaid from '../../../Assets/unpaid.svg';
import overdue from '../../../Assets/overdue.svg';
import { Text } from 'react-native';
import {
  PaymentsDateFilterOption,
  PaymentMode,
  PaymentModeCode,
  PaymentStatus,
  PaymentStatusCode,
  PaymentSummaryStatus,
} from '../types/enums';
//todo
import moment from 'moment-timezone';
import switchIcon from '../../../Assets/switchIcon.svg';
import helpIcon from '../../../Assets/helpIcon.svg';
import cancelled from '../../../Assets/cancelled.svg';
import { Colors } from '../colors';
import Icon from 'react-native-easy-icon';

export const getPaymentsStatusAsset = (type: string) => {
  switch (type) {
    case PaymentStatus.SuccessFull:
      return (
        <Text>
          <Icon type="antdesign" name="checkcircle" size={13} color="#4CA6D0" />
        </Text>
      );
    case PaymentStatus.UnSucessFull:
      return <img src={unpaid} />;
    case PaymentStatus.Pending:
      return <img src={overdue} />;
    case PaymentStatus.Cancelled:
      return <img src={cancelled} />;
    case PaymentStatus.Settled:
      return <img src={successTick} />;
    case PaymentStatus.Settlment_Initiated:
      return <img src={overdue} />;
    default:
      return null;
  }
};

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
    case PaymentModeCode.creditCard:
      return PaymentMode.creditCard;
    case PaymentModeCode.CreditNote:
      return PaymentMode.CreditNote;
    default:
      return null;
  }
};

export const getMapOfPaymentsMode = (mode: string) => {
  switch (mode) {
    case PaymentMode.OfflineCash:
      return PaymentModeCode.OfflineCash;
    case PaymentMode.OfflineCheque:
      return PaymentModeCode.OfflineCheque;
    case PaymentMode.Online:
      return PaymentModeCode.Online;
    case PaymentMode.NetBanking:
      return PaymentModeCode.NetBanking;
    case PaymentMode.OfflineBankTransfer:
      return PaymentModeCode.OfflineBankTransfer;
    case PaymentMode.UPI:
      return PaymentModeCode.UPI;
    case PaymentMode.Wallet:
      return PaymentModeCode.Wallet;
    case PaymentMode.offlineDD:
      return PaymentModeCode.offlineDD;
    case PaymentMode.CreditNote:
      return PaymentModeCode.CreditNote;
    default:
      return null;
  }
};

export const DateSelectionOptionsArray = [
  {
    label: PaymentsDateFilterOption.Today,
  },
  {
    label: PaymentsDateFilterOption.Yesterday,
  },
  {
    label: PaymentsDateFilterOption.This_Week,
  },
  {
    label: PaymentsDateFilterOption.This_Month,
  },
  {
    label: PaymentsDateFilterOption.This_Quarter,
  },
  {
    label: PaymentsDateFilterOption.This_Year,
  },
  {
    label: PaymentsDateFilterOption.Date_Range,
  },
];

export const DateSelectionOptions = {
  Today: {
    label: PaymentsDateFilterOption.Today,
    dateTime: {
      startDate: moment().format('DD/MM/YYYY'),
      endDate: moment().format('DD/MM/YYYY'),
    },
  },
  Yesterday: {
    label: PaymentsDateFilterOption.Yesterday,
    dateTime: {
      startDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
      endDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
    },
  },
  Month: {
    label: PaymentsDateFilterOption.This_Month,
    dateTime: {
      startDate: moment().startOf('month').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('month').format('DD/MM/YYYY').toString(),
    },
  },
  Quarter: {
    label: PaymentsDateFilterOption.This_Quarter,
    dateTime: {
      startDate: moment().startOf('quarter').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('quarter').format('DD/MM/YYYY').toString(),
    },
  },
  Year: {
    label: PaymentsDateFilterOption.This_Year,
    dateTime: {
      startDate: moment().startOf('year').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('year').format('DD/MM/YYYY').toString(),
    },
  },
};

export const splitStrToKeyValuePair = (searchString: string) => {
  const searchValue = searchString.split(':');
  return { [searchValue[0].trim()]: searchValue[1].trim() };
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

export const PaymentsMoreOptionArray1 = [
  {
    icon: (
      <img
        src={switchIcon}
        style={{ color: Colors.zonoWhite, marginRight: 9 }}
      />
    ),
    text: 'Switch to Invoices',
    action: () => {
      console.log('Switch');
    },
  },
  {
    icon: (
      <img src={helpIcon} style={{ color: Colors.zonoWhite, marginRight: 9 }} />
    ),
    text: 'Help',
    action: () => {
      console.log('Help');
    },
  },
];

export const getPaymentStatusFromCode = (paymentStatusCode: string) => {
  switch (paymentStatusCode) {
    case PaymentStatusCode.SuccessFull:
      return PaymentStatus.SuccessFull;
    case PaymentStatusCode.UnSucessFull:
      return PaymentStatus.UnSucessFull;
    case PaymentStatusCode.Pending:
      return PaymentStatus.Pending;
    case PaymentStatusCode.Cancelled:
      return PaymentStatus.Cancelled;
    case PaymentStatusCode.Settled:
      return PaymentStatus.Settled;
    case PaymentStatusCode.Settlment_Initiated:
      return PaymentStatusCode.Settlment_Initiated;
    default:
      return '';
  }
};

export const getSettlementStatusCode = (PaymentSettleMentStatusEnum) => {
  switch (PaymentSettleMentStatusEnum) {
    case PaymentSettleMentStatusEnum.SETTLED_TO_SELLER_INITIATED:
      return PaymentSettleMentStatusEnum.SETTLED_TO_SELLER_INITIATED;
    case PaymentSettleMentStatusEnum.SETTLED_TO_SELLER:
      return PaymentSettleMentStatusEnum.SETTLED_TO_SELLER;
    default:
      return '';
  }
};
export const paymentStatuses = [
  {
    key: 'Success',
    value: 'P',
  },
  {
    key: 'Failed',
    value: 'F',
  },
  {
    key: 'Pending',
    value: 'C',
  },
  {
    key: 'Cancelled',
    value: 'N',
  },
];

export const getApiPaymentStatusForStatus = (status: string) => {
  switch (status) {
    case PaymentStatus.SuccessFull:
      return 'PAID';
    case PaymentStatus.UnSucessFull:
      return 'FAIL';
    case PaymentStatus.Pending:
      return 'PENDING';
    default:
      break;
  }
};

export const getLocalStatusFromApiCodes = (apiCodes: string) => {
  switch (apiCodes) {
    case 'PAID':
      return PaymentStatus.SuccessFull;
    case 'FAIL':
      return PaymentStatus.UnSucessFull;
    case 'PENDING':
      return PaymentStatus.Pending;
    default:
      break;
  }
};
