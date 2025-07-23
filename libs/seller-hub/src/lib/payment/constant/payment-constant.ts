import { PaymentFieldKeys, PaymentModeType } from '../../constants';

export const defaultPaymentDetails = [
  {
    key: PaymentFieldKeys.PAYMENT_MODE,
    label: 'Payment Mode',
  },
  {
    key: PaymentFieldKeys.AMOUNT_PAID,
    label: 'Amount Paid',
  },
  {
    key: PaymentFieldKeys.PAYMENT_DATE,
    label: 'Payment Date',
  },
  {
    key: PaymentFieldKeys.PAYMENT_TIME,
    label: 'Payment Time',
  },
  {
    key: PaymentFieldKeys.PAYMENT_REFERENCE_CODE,
    label: 'Doc Number',
  },
];

export const commonFields = [
  {
    key: PaymentFieldKeys.BANK_NAME,
    label: 'Bank Name',
  },
  {
    key: PaymentFieldKeys.BANK_ACCOUNT_NUMBER,
    label: 'Account Number',
  },
  {
    key: PaymentFieldKeys.NARRATION,
    label: 'Narration',
  },
];

export const paymentTypeFields: Record<
  PaymentModeType,
  { key: PaymentFieldKeys; label: string }[]
> = {
  [PaymentModeType.CHQ]: [
    { key: PaymentFieldKeys.INSTRUMENT_NUMBER, label: 'Cheque Number' },
    ...commonFields,
  ],
  [PaymentModeType.DD]: [
    { key: PaymentFieldKeys.INSTRUMENT_NUMBER, label: 'Demand Draft Number' },
    ...commonFields,
  ],
  [PaymentModeType.BNTR]: [
    ...commonFields,
    { key: PaymentFieldKeys.BANK_REFERENCE, label: 'UTR No' },
  ],
  [PaymentModeType.CASH]: commonFields.filter(
    (field) =>
      field.key !== PaymentFieldKeys.BANK_NAME &&
      field.key !== PaymentFieldKeys.BANK_ACCOUNT_NUMBER
  ),
  [PaymentModeType.UPI]: [
    ...commonFields.filter(
      (field) =>
        field.key !== PaymentFieldKeys.BANK_NAME &&
        field.key !== PaymentFieldKeys.BANK_ACCOUNT_NUMBER
    ),
    { key: PaymentFieldKeys.UPI_ID, label: 'UPI ID' },
    { key: PaymentFieldKeys.BANK_REFERENCE, label: 'UTR No' },
  ],
  [PaymentModeType.CREDIT_CARD]: [
    ...commonFields.filter(
      (field) =>
        field.key !== PaymentFieldKeys.BANK_NAME &&
        field.key !== PaymentFieldKeys.BANK_ACCOUNT_NUMBER
    ),
    { key: PaymentFieldKeys.CARD_NUMBER, label: 'Credit/Debit Card Number' },
    { key: PaymentFieldKeys.CARD_TYPE, label: 'Card Type' },
    { key: PaymentFieldKeys.PAYMENT_PROVIDER, label: 'Provider' },
  ],
};
