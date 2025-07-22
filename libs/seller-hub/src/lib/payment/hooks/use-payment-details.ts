import { Invoice, PaymentDetailsByiIdResponse } from '@zonofi/zono-money-store';
import { PaymentFieldKeys, PaymentModeType } from '../../constants';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';

interface UsePaymentDetailsProps {
  paymentData?: PaymentDetailsByiIdResponse;
}
const defaultPaymentDetails = [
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

export const paymentTypeFields: Record<PaymentModeType, typeof commonFields> = {
  [PaymentModeType.CHQ]: [
    {
      key: PaymentFieldKeys.INSTRUMENT_NUMBER,
      label: 'Cheque Number',
    },
    ...commonFields,
  ],

  [PaymentModeType.DD]: [
    {
      key: PaymentFieldKeys.INSTRUMENT_NUMBER,
      label: 'Demand Draft Number',
    },
    ...commonFields,
  ],
  [PaymentModeType.BNTR]: [
    ...commonFields,
    {
      key: PaymentFieldKeys.BANK_REFERENCE,
      label: 'UTR No',
    },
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
    {
      key: PaymentFieldKeys.BANK_REFERENCE,
      label: 'UTR No',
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
      label: 'Credit/Debit Card Number',
    },
    { key: PaymentFieldKeys.CARD_TYPE, label: 'Card Type' },
    { key: PaymentFieldKeys.PAYMENT_PROVIDER, label: 'Provider' },
  ],
};

export const usePaymentDetails = () => {
  const paymentDetailsDataMapping = ({
    paymentData,
  }: UsePaymentDetailsProps) => {
    const defaultDetailsData = {
      paymentDetails: {
        mappedPaymentDetails: [],
        paymentMediaFiles: [],
        mappedPaymentInvoice: [],
      },
      paymentType: '',
    };

    if (!paymentData) return defaultDetailsData;

    const updates: {
      paymentMediaFiles?: any[];
      mappedPaymentInvoice?: Invoice[];
    } = {};

    // Process media files
    if (paymentData.files?.length) {
      updates.paymentMediaFiles = paymentData.files.map((file) => ({
        id: Math.ceil(Math.random() * 1000),
        path: file.url,
        name: file.fileName,
        mime: 'image/jpeg',
      }));
    }

    // Process invoices
    if (paymentData.paymentInvoiceMap?.length) {
      updates.mappedPaymentInvoice = paymentData.paymentInvoiceMap.map(
        (item) => item.invoice
      ) as Invoice[];
    }

    // Process payment mode
    const modeKey = paymentData.paymentMode?.toUpperCase();
    const mode =
      modeKey && PaymentModeType[modeKey as keyof typeof PaymentModeType];

    // Format time in IST with AM/PM
    const paymentTime = formatTimeIST(paymentData.paymentDate);

    let paymentType = '';

    const mappedPaymentDetails = [
      ...defaultPaymentDetails,
      ...(paymentTypeFields[mode as keyof typeof PaymentModeType] || []),
    ].map((field) => {
      const responseKey = Object.keys(paymentData).find(
        (key) => key.toLowerCase() === field.key.toLowerCase()
      );

      let value =
        field.key === PaymentFieldKeys.PAYMENT_TIME
          ? paymentTime
          : responseKey
          ? paymentData[responseKey as keyof PaymentDetailsByiIdResponse]
          : 'N/A';

      switch (field.key) {
        case PaymentFieldKeys.PAYMENT_MODE:
          value = mode ? String(mode) : 'N/A';
          break;

        case PaymentFieldKeys.AMOUNT_PAID:
          value = value ? `₹ ${getFormattedAmount(value)}` : '₹ 0';
          break;

        case PaymentFieldKeys.PAYMENT_DATE:
          value = formatDate(value);
          break;

        case PaymentFieldKeys.PAYMENT_TYPE:
          paymentType = String(value);
          break;
      }

      return {
        ...field,
        value: value != null ? String(value) : 'N/A',
      };
    });

    return {
      paymentDetails: {
        mappedPaymentDetails,
        paymentMediaFiles: updates.paymentMediaFiles || [],
        mappedPaymentInvoice: updates.mappedPaymentInvoice || [],
      },
      paymentType,
    };
  };

  return { paymentDetailsDataMapping };
};

// Format time to IST (India) in AM/PM format
function formatTimeIST(dateString?: string): string {
  if (!dateString) return 'N/A';

  const date = new Date(dateString);
  if (isNaN(date.getTime())) return 'N/A';

  return new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  }).format(date);
}

// Format date to dd/mm/yyyy format
function formatDate(value: any): string {
  try {
    const date = new Date(value);
    if (!isNaN(date.getTime())) {
      return `${String(date.getDate()).padStart(2, '0')}/${String(
        date.getMonth() + 1
      ).padStart(2, '0')}/${date.getFullYear()}`;
    }

    const [year, month, day] = String(value).split(/[-/]/);
    return day && month && year ? `${day}/${month}/${year}` : 'N/A';
  } catch {
    return 'N/A';
  }
}
