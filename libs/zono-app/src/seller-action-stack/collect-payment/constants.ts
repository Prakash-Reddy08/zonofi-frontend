import { Strings } from '../../constants';
import { PaymentFieldKeys, PaymentModeType } from '../../types';

export const commonFields = [
  { key: PaymentFieldKeys.PAYMENT_MODE, label: Strings.PAYMENT_MODE },
  { key: PaymentFieldKeys.AMOUNT_PAID, label: Strings.AMOUNT_PAID },
  { key: PaymentFieldKeys.PAYMENT_DATE, label: Strings.PAYMENT_DATE },
  { key: PaymentFieldKeys.PAYMENT_TIME, label: Strings.PAYMENT_TIME },
  {
    key: PaymentFieldKeys.PAYMENT_REFERENCE_CODE,
    label: Strings.PAYMENT_REFERENCE_CODE,
  },
  { key: PaymentFieldKeys.BANK_NAME, label: Strings.BANK_NAME },
  { key: PaymentFieldKeys.INSTRUMENT_NUMBER, label: Strings.INSTRUMENT_NUMBER },
  {
    key: PaymentFieldKeys.BANK_ACCOUNT_NUMBER,
    label: Strings.BANK_ACCOUNT_NUMBER,
  },
  { key: PaymentFieldKeys.NARRATION, label: Strings.NARRATION },
];

export const paymentTypeFields: Record<PaymentModeType, typeof commonFields> = {
  [PaymentModeType.CASH]: commonFields.filter(
    (field) =>
      field.key !== PaymentFieldKeys.BANK_NAME &&
      field.key !== PaymentFieldKeys.BANK_ACCOUNT_NUMBER
  ),
  [PaymentModeType.UPI]: [
    ...commonFields.filter(
      (field) => field.key !== PaymentFieldKeys.PAYMENT_REFERENCE_CODE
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
