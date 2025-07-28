import { useCallback, useEffect, useState } from 'react';
import {
  PaymentFieldKeys,
  paymentTypeFields,
  PaymentModeType,
  defaultPaymentDetails,
} from '@zonofi/seller-hub';
import {
  useAppSelector,
  getEditPaymentDetails,
  getSelectedItems,
  getPaymentCustomerInfo,
  getSellerWorkspaceId,
  clearSelectedItemsMap,
  dispatch,
  updateSelectedItemsMap,
} from '@zonofi/zono-money-store';
// TODO: Fix import path if project config does not resolve this alias
// TODO: Replace 'any' with PaymentDetailsMap and PaymentDetailsState when import path is resolved
// import { PaymentDetailsMap, PaymentDetailsState } from '@zonofi/zono-money-store/lib/payment';
// import { PaymentDetailsMap, PaymentDetailsState } from '../../../../../../libs/zono-money/store/src/lib/payment/payment-model';

type PaymentDetailsMap = any;
type PaymentDetailsState = any;
import dayjs from 'dayjs';
import { isEmpty } from 'lodash';

export function usePaymentDetails() {
  const paymentData: PaymentDetailsState = useAppSelector(
    getEditPaymentDetails
  );
  const selectedInvoiceItems = useAppSelector(getSelectedItems);

  const [paymentDetails, setPaymentDetails] = useState<PaymentDetailsMap>({});
  const [paymentState, setPaymentState] = useState<{
    paymentMode: PaymentModeType | null;
    paymentType: string;
  }>({
    paymentMode: null,
    paymentType: '',
  });

  useEffect(() => {
    if (paymentData?.paymentDetails?.length > 0) {
      const initialData: PaymentDetailsMap = {};
      paymentData.paymentDetails.forEach(
        (field: { key: string; value?: any }) => {
          let value = field.value ?? '';
          switch (field.key) {
            case PaymentFieldKeys.PAYMENT_DATE:
              if (typeof value === 'string' && value !== 'Invalid Date') {
                initialData[field.key] = value;
              }
              break;
            case PaymentFieldKeys.PAYMENT_TIME:
              if (typeof value === 'string') {
                const parsed = dayjs(value, ['h:mm A', 'H:mm']);
                value = parsed.isValid() ? parsed.format('HH:mm') : value;
              }
              break;
            case PaymentFieldKeys.AMOUNT_PAID:
              if (typeof value === 'string') {
                value = value.replace(/^₹\s?/, '');
              }
              break;
            default:
              break;
          }
          initialData[field.key] = value;
        }
      );
      setPaymentDetails(initialData);
      const modeField = paymentData.paymentDetails.find(
        (field: { key: string; value?: any }) =>
          field.key === PaymentFieldKeys.PAYMENT_MODE
      );
      if (modeField?.value) {
        setPaymentState((prev) => ({
          ...prev,
          paymentMode: modeField.value as PaymentModeType,
        }));
      }
    }
    if (
      isEmpty(selectedInvoiceItems) &&
      paymentData?.paymentInvoice?.length > 0
    ) {
      paymentData.paymentInvoice.forEach((invoice: any) => {
        dispatch(updateSelectedItemsMap(invoice));
      });
    }
  }, [paymentData]);

  const handleFieldChange = useCallback((key: string, value: any) => {
    setPaymentDetails((prev: PaymentDetailsMap) => {
      const updated = { ...prev, [key]: value };
      if (key === PaymentFieldKeys.PAYMENT_MODE) {
        const mode = value as PaymentModeType;
        const newModeFields = paymentTypeFields[mode] || [];
        const updatedDetails: PaymentDetailsMap = {};
        [...defaultPaymentDetails, ...newModeFields].forEach(
          (field: { key: string }) => {
            updatedDetails[field.key] = updated[field.key] ?? '';
          }
        );
        return updatedDetails;
      }
      return updated;
    });
    if (key === PaymentFieldKeys.PAYMENT_MODE) {
      setPaymentState((prev) => ({
        ...prev,
        paymentMode: value as PaymentModeType,
      }));
    }
  }, []);

  return {
    paymentDetails,
    setPaymentDetails,
    paymentState,
    setPaymentState,
    handleFieldChange,
    paymentData,
    selectedInvoiceItems,
  };
}
