import { Strings } from '../../constants';
import {
  InputKeyboardType,
  PaymentFieldKeys,
  PaymentModeType,
} from '../../types';

export const initialPaymentModeData = [
  { label: PaymentModeType.CASH, value: PaymentModeType.CASH },
  { label: PaymentModeType.CHQ, value: PaymentModeType.CHQ },
  { label: PaymentModeType.UPI, value: PaymentModeType.UPI },
  { label: PaymentModeType.DD, value: PaymentModeType.DD },
  { label: PaymentModeType.BNTR, value: PaymentModeType.BNTR },
  { label: PaymentModeType.NET_BANKING, value: PaymentModeType.NET_BANKING },
  { label: PaymentModeType.CREDIT_CARD, value: PaymentModeType.CREDIT_CARD },
  { label: PaymentModeType.CREDIT_NOTE, value: PaymentModeType.CREDIT_NOTE },
  { label: PaymentModeType.WALLET, value: PaymentModeType.WALLET },
  { label: PaymentModeType.ONLINE, value: PaymentModeType.ONLINE },
];

export const defaultPaymentDetails = [
  {
    key: PaymentFieldKeys.PAYMENT_MODE,
    label: Strings.PAYMENT_MODE,
    type: 'dropdown',
  },
  {
    key: PaymentFieldKeys.AMOUNT_PAID,
    label: Strings.AMOUNT_PAID,
    prefix: Strings.RUPEE_SIGN,
    keyboardType: InputKeyboardType.NUMBER,
  },
  {
    key: PaymentFieldKeys.PAYMENT_DATE,
    label: Strings.PAYMENT_DATE,
    type: 'date',
  },
  {
    key: PaymentFieldKeys.PAYMENT_TIME,
    label: Strings.PAYMENT_TIME,
    type: 'time',
  },
  {
    key: PaymentFieldKeys.NARRATION,
    label: Strings.NARRATION,
  },
];

export const commonFields = [
  {
    key: PaymentFieldKeys.PAYMENT_REFERENCE_CODE,
    label: Strings.PAYMENT_REFERENCE_CODE,
  },
  { key: PaymentFieldKeys.BANK_NAME, label: Strings.BANK_NAME },
  {
    key: PaymentFieldKeys.BANK_ACCOUNT_NUMBER,
    label: Strings.BANK_ACCOUNT_NUMBER,
  },
];

export const paymentTypeFields: Record<PaymentModeType, typeof commonFields> = {
  [PaymentModeType.CASH]: commonFields.filter(
    (field) =>
      field.key !== PaymentFieldKeys.BANK_NAME &&
      field.key !== PaymentFieldKeys.BANK_ACCOUNT_NUMBER
  ),
  [PaymentModeType.UPI]: [
    ...commonFields.filter(
      (field) =>
        field.key !== PaymentFieldKeys.PAYMENT_REFERENCE_CODE &&
        field.key !== PaymentFieldKeys.BANK_NAME &&
        field.key !== PaymentFieldKeys.BANK_ACCOUNT_NUMBER
    ),
    { key: PaymentFieldKeys.UPI_ID, label: Strings.UPI_ID },
    { key: PaymentFieldKeys.PAYMENT_REFERENCE_CODE, label: Strings.UTR_NO },
  ],
  [PaymentModeType.ONLINE]: commonFields,
  [PaymentModeType.WALLET]: commonFields,
  [PaymentModeType.NET_BANKING]: commonFields,
  [PaymentModeType.CREDIT_CARD]: commonFields,
  [PaymentModeType.CREDIT_NOTE]: commonFields,
  [PaymentModeType.BNTR]: commonFields,
  [PaymentModeType.CHQ]: commonFields,
  [PaymentModeType.DD]: commonFields,
};
