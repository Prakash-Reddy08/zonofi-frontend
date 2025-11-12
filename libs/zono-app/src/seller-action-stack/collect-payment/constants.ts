import {
  Strings,
  createLazyStringsArray,
  createLazyStringsObject,
} from '../../locales';
import {
  InputKeyboardType,
  PaymentFieldKeys,
  PaymentModeType,
} from '../../types';
import { amountValidate, getCurrencySign } from '@zonofi/common';

// Initial data for payment mode options in dropdown
// No proxy needed - doesn't use Strings
export const initialPaymentModeData = [
  { label: PaymentModeType.CASH, value: PaymentModeType.CASH },
  { label: PaymentModeType.CHQ, value: PaymentModeType.CHQ },
  { label: PaymentModeType.UPI, value: PaymentModeType.UPI },
  { label: PaymentModeType.DD, value: PaymentModeType.DD },
  { label: PaymentModeType.BNTR, value: PaymentModeType.BNTR },
  { label: PaymentModeType.CREDIT_CARD, value: PaymentModeType.CREDIT_CARD },
];

// Getter function for default payment details
const getDefaultPaymentDetailsInternal = () => [
  {
    key: PaymentFieldKeys.PAYMENT_MODE,
    label: Strings.PAYMENT_MODE,
    type: 'dropdown',
    required: true,
  },
  {
    key: PaymentFieldKeys.AMOUNT_PAID,
    label: Strings.AMOUNT_PAID,
    prefix: getCurrencySign(),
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

// Export using generic proxy helper
export const defaultPaymentDetails = createLazyStringsArray(
  getDefaultPaymentDetailsInternal
);

// Getter function for common fields
const getCommonFieldsInternal = () => [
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

// Export using generic proxy helper
export const commonFields = createLazyStringsArray(getCommonFieldsInternal);

// Getter function for payment type fields
const getPaymentTypeFieldsInternal = (): Record<
  PaymentModeType,
  typeof commonFields
> => {
  const common = getCommonFieldsInternal();

  return {
    [PaymentModeType.CASH]: common.filter(
      (field) =>
        field.key !== PaymentFieldKeys.BANK_NAME &&
        field.key !== PaymentFieldKeys.BANK_ACCOUNT_NUMBER
    ),
    [PaymentModeType.UPI]: [
      ...common.filter(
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
      ...common.filter(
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
      ...common.map((field) =>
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
      ...common,
    ],
    [PaymentModeType.DD]: [
      {
        key: PaymentFieldKeys.INSTRUMENT_NUMBER,
        label: Strings.DEMAND_DRAFT_NUMBER,
        required: true,
      },
      ...common.map((field) =>
        field.key === PaymentFieldKeys.BANK_ACCOUNT_NUMBER
          ? { ...field, required: true }
          : field
      ),
    ],
  };
};

// Export using generic proxy helper
export const paymentTypeFields = createLazyStringsObject(
  getPaymentTypeFieldsInternal
);
