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
import { Strings } from '../../locales';
import { formatTo12Hour, formatToIndianCurrency } from '../../helpers';
import { i18nService } from '@zonofi/i18n';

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
  }: UsePaymentDetailsDataProps): ProcessedPaymentData => {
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

    // Process payment mode
    const modeKey = Object.keys(PaymentModeType).find(
      (key) => key === paymentData.paymentMode.toUpperCase()
    ) as keyof typeof PaymentModeType;
    const mode = PaymentModeType[modeKey];

    // Extract and format time from paymentDate
    let paymentTime = 'N/A';
    if (paymentData.paymentDate) {
      const timePart = paymentData.paymentDate.split(' ')[1];
      if (timePart) {
        paymentTime = formatTo12Hour(timePart);
      }
    }

    const mappedPaymentDetails = [
      ...defaultPaymentDetails,
      ...(paymentTypeFields[mode] || []),
    ].map((field) => {
      const responseKey = Object.keys(paymentData).find(
        (key) => key.toLowerCase() === field.key.toLowerCase()
      );

      // For paymentTime field, use our formatted time value
      let value =
        field.key === PaymentFieldKeys.PAYMENT_TIME
          ? paymentTime
          : responseKey
            ? paymentData[responseKey as keyof OfflinePaymentDetails]
            : 'N/A';

      switch (field.key) {
        case PaymentFieldKeys.PAYMENT_MODE:
          value = String(mode);
          break;
        case PaymentFieldKeys.AMOUNT_PAID:
          value = `${i18nService.getCurrencySymbol()} ${formatToIndianCurrency(String(value))}`;
          break;
        case PaymentFieldKeys.PAYMENT_DATE: {
          let formattedDate = 'N/A';
          if (value) {
            const date = new Date(value);
            if (!isNaN(date.getTime())) {
              formattedDate = [
                String(date.getDate()).padStart(2, '0'),
                String(date.getMonth() + 1).padStart(2, '0'),
                date.getFullYear(),
              ].join('/');
            } else {
              const [year, month, day] = String(value).split(/[-/]/);
              formattedDate =
                day && month && year ? `${day}/${month}/${year}` : 'N/A';
            }
          }
          value = formattedDate;
          break;
        }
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
