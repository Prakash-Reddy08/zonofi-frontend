import { Invoice, OfflinePaymentDetails } from '@zonofi/seller-rtk-store';
import {
  MappedPaymentDetailsState,
  PaymentFieldKeys,
  PaymentModeType,
} from '../../types';
import {
  defaultPaymentDetails,
  paymentTypeFields,
} from '../../seller-action-stack';
import { Strings } from '../../constants';
import { formatToIndianCurrency } from '../../helpers';

interface ProcessedPaymentData {
  paymentDetails: MappedPaymentDetailsState;
  paymentType: string;
}

interface UsePaymentDetailsDataProps {
  paymentData?: OfflinePaymentDetails;
}

export const usePaymentDetailsData = () => {
  const ProcessedPaymentDataMapping = ({
    paymentData,
  }: UsePaymentDetailsDataProps) => {
    const defaultReturn: ProcessedPaymentData = {
      paymentDetails: {
        mappedPaymentDetails: [],
        paymentMediaFiles: [],
        mappedPaymentInvoice: [],
      },
      paymentType: '',
    };

    if (!paymentData) return defaultReturn;

    let paymentType = '';
    const updates: Partial<MappedPaymentDetailsState> = {};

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

    // Process payment fields
    const modeKey = Object.keys(PaymentModeType).find(
      (key) => key === paymentData.paymentMode.toUpperCase()
    ) as keyof typeof PaymentModeType;
    const mode = PaymentModeType[modeKey];

    const mappedPaymentDetails = [
      ...defaultPaymentDetails,
      ...(paymentTypeFields[mode] || []),
    ].map((field) => {
      const responseKey = Object.keys(paymentData).find(
        (key) => key.toLowerCase() === field.key.toLowerCase()
      );

      let value = responseKey
        ? paymentData[responseKey as keyof OfflinePaymentDetails]
        : 'N/A';

      switch (field.key) {
        case PaymentFieldKeys.PAYMENT_MODE:
          value = String(mode);
          break;
        case PaymentFieldKeys.AMOUNT_PAID:
          value = `${Strings.RUPEE_SIGN} ${formatToIndianCurrency(
            String(value)
          )}`;
          break;
        case PaymentFieldKeys.PAYMENT_DATE:
          if (value) {
            const [datePart] = String(value).split(' ');
            const [year, month, day] = datePart.split('-');
            value = `${day}/${month}/${year}`;
          }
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

  return { ProcessedPaymentDataMapping };
};
