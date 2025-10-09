import { i18nService } from '@zonofi/i18n';
import { Strings } from '../../locales';
import {
  InputKeyboardType,
  PaymentFieldKeys,
  PaymentModeType,
} from '../../types';
import { amountValidate } from '@zonofi/common';

// Initial data for payment mode options in dropdown
export const initialPaymentModeData = [
  { label: PaymentModeType.CASH, value: PaymentModeType.CASH },
  { label: PaymentModeType.CHQ, value: PaymentModeType.CHQ },
  { label: PaymentModeType.UPI, value: PaymentModeType.UPI },
  { label: PaymentModeType.DD, value: PaymentModeType.DD },
  { label: PaymentModeType.BNTR, value: PaymentModeType.BNTR },
  { label: PaymentModeType.CREDIT_CARD, value: PaymentModeType.CREDIT_CARD },
];

// Default payment fields for all payment modes
export const defaultPaymentDetails = [
  {
    key: PaymentFieldKeys.PAYMENT_MODE,
    label: Strings.PAYMENT_MODE,
    type: 'dropdown',
    required: true,
  },
  {
    key: PaymentFieldKeys.AMOUNT_PAID,
    label: Strings.AMOUNT_PAID,
    prefix: i18nService.getCurrencySymbol(),
    keyboardType: InputKeyboardType.NUMBER,
    required: true,
    validateInput: amountValidate,
  },
  {
    key: PaymentFieldKeys.PAYMENT_DATE,
    label: Strings.PAYMENT_DATE,
    type: 'date',
    required: true,
  },
  {
    key: PaymentFieldKeys.PAYMENT_TIME,
    label: Strings.PAYMENT_TIME,
    type: 'time',
    required: true,
  },
  {
    key: PaymentFieldKeys.PAYMENT_REFERENCE_CODE,
    label: Strings.DOC_NUMBER_SHORT,
    required: true,
  },
];

// Common fields shared across multiple payment modes
export const commonFields = [
  { key: PaymentFieldKeys.BANK_NAME, label: Strings.BANK_NAME, required: true },
  {
    key: PaymentFieldKeys.BANK_ACCOUNT_NUMBER,
    label: Strings.ACCOUNT_NUMBER,
  },
  {
    key: PaymentFieldKeys.NARRATION,
    label: Strings.NARRATION,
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
        field.key !== PaymentFieldKeys.BANK_NAME &&
        field.key !== PaymentFieldKeys.BANK_ACCOUNT_NUMBER
    ),
    { key: PaymentFieldKeys.UPI_ID, label: Strings.UPI_ID, required: true },
    {
      key: PaymentFieldKeys.BANK_REFERENCE,
      label: Strings.UTR_NO,
      required: true,
    },
  ],
  [PaymentModeType.CREDIT_CARD]: [
    ...commonFields.filter(
      (field) =>
        field.key !== PaymentFieldKeys.BANK_NAME &&
        field.key !== PaymentFieldKeys.BANK_ACCOUNT_NUMBER
    ),
    {
      key: PaymentFieldKeys.CARD_NUMBER,
      label: Strings.CREDIT_DEBIT_NUMBER,
      required: true,
    },
    { key: PaymentFieldKeys.CARD_TYPE, label: Strings.CARD_TYPE },
    { key: PaymentFieldKeys.PAYMENT_PROVIDER, label: Strings.PROVIDER },
  ],
  [PaymentModeType.BNTR]: [
    ...commonFields.map((field) =>
      field.key === PaymentFieldKeys.BANK_ACCOUNT_NUMBER
        ? { ...field, required: true }
        : field
    ),
    {
      key: PaymentFieldKeys.BANK_REFERENCE,
      label: Strings.UTR_NO,
      required: true,
    },
  ],
  [PaymentModeType.CHQ]: [
    {
      key: PaymentFieldKeys.INSTRUMENT_NUMBER,
      label: Strings.CHEQUE_NUMBER,
      required: true,
    },
    ...commonFields,
  ],
  [PaymentModeType.DD]: [
    {
      key: PaymentFieldKeys.INSTRUMENT_NUMBER,
      label: Strings.DEMAND_DRAFT_NUMBER,
      required: true,
    },
    ...commonFields.map((field) =>
      field.key === PaymentFieldKeys.BANK_ACCOUNT_NUMBER
        ? { ...field, required: true }
        : field
    ),
  ],
};
