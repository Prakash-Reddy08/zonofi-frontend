import { Invoice, PaymentDetailsByiIdResponse } from '@zonofi/zono-money-store';
import { PaymentFieldKeys, PaymentModeType } from '../../constants';
import { getFormattedAmount } from '@zonofi/common/functions/format-amount';
import { formatDate, formatTimeIST } from '../helper';
import { defaultPaymentDetails, paymentTypeFields } from '../constant';
import { PaymentDetailsState } from '../../types';

interface UsePaymentDetailsProps {
  paymentData?: PaymentDetailsByiIdResponse;
}

export const usePaymentDetails = () => {
  const paymentDetailsDataMapping = ({
    paymentData,
  }: UsePaymentDetailsProps) => {
    const defaultDetailsData = {
      mappedPaymentDetails: {
        paymentDetails: [],
        paymentMedia: [],
        paymentInvoice: [],
      },
      paymentType: '',
    };

    if (!paymentData) return defaultDetailsData;

    const updates: Partial<PaymentDetailsState> = {};

    // Process media files
    if (paymentData.files?.length) {
      updates.paymentMedia = paymentData.files.map((file) => ({
        id: Math.ceil(Math.random() * 1000),
        path: file.url,
        name: file.fileName,
        mime: 'image/jpeg',
      }));
    }

    // Process invoices
    if (paymentData.paymentInvoiceMap?.length) {
      updates.paymentInvoice = paymentData.paymentInvoiceMap.map(
        (item) => item.invoice
      ) as Invoice[];
    }

    // Payment mode from enum
    const modeKey =
      paymentData.paymentMode?.toUpperCase() as keyof typeof PaymentModeType;
    const mode = PaymentModeType[modeKey] as PaymentModeType | undefined;

    // Format time in IST
    const paymentTime = formatTimeIST(paymentData.paymentDate);

    // Additional fields based on payment mode
    const additionalFields =
      mode && paymentTypeFields[mode] ? paymentTypeFields[mode] : [];

    let paymentType = '';

    const paymentDetails = [...defaultPaymentDetails, ...additionalFields].map(
      (field) => {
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
      }
    );

    return {
      mappedPaymentDetails: {
        paymentDetails,
        paymentMedia: updates.paymentMedia || [],
        paymentInvoice: updates.paymentInvoice || [],
      },
      paymentType,
    };
  };

  return { paymentDetailsDataMapping };
};
