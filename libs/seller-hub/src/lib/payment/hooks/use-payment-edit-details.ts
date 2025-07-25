import {
  clearSelectedItemsMap,
  dispatch,
  getEditPaymentDetails,
  getSelectedItems,
  MediaItem,
  PaymentDetailsMap,
  PaymentDetailsState,
  updateSelectedItemsMap,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useCallback, useEffect, useState } from 'react';
import { PaymentFieldKeys, PaymentModeType } from '../../constants';
import dayjs from 'dayjs';
import { isEmpty } from 'lodash';
import { useNavigate } from 'react-router-dom';

export const usePaymentEditDetails = () => {
  const navigate = useNavigate();

  const paymentData: PaymentDetailsState = useAppSelector(
    getEditPaymentDetails
  );
  const selectedInvoiceItems = useAppSelector(getSelectedItems);

  const [paymentDetails, setPaymentDetails] = useState<PaymentDetailsMap>({});
  const [uploadedMedia, setUploadedMedia] = useState<MediaItem[]>([]);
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

      paymentData.paymentDetails.forEach((field) => {
        let value = field.value ?? '';

        switch (field.key) {
          case PaymentFieldKeys.PAYMENT_DATE:
            if (typeof value === 'string') {
              const [day, month, year] = value.split('/');
              value = `${year}-${month}-${day}`;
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
      });

      setPaymentDetails(initialData);

      const modeField = paymentData.paymentDetails.find(
        (field) => field.key === PaymentFieldKeys.PAYMENT_MODE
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
      paymentData.paymentInvoice.forEach((invoice, index) => {
        dispatch(updateSelectedItemsMap(invoice));
      });
    }

    if (paymentData?.paymentMedia?.length > 0) {
      setUploadedMedia(paymentData.paymentMedia);
    }
  }, [paymentData]);

  const handleFieldChange = useCallback((key: string, value: any) => {
    setPaymentDetails((prev) => ({
      ...prev,
      [key]: value,
    }));

    if (key === PaymentFieldKeys.PAYMENT_MODE) {
      setPaymentState((prev) => ({
        ...prev,
        paymentMode: value as PaymentModeType,
      }));
    }
  }, []);

  const handleBackState = () => {
    dispatch(clearSelectedItemsMap());
    navigate(-1);
  };

  useEffect(() => {
    const handleWindowBack = () => {
      handleBackState();
    };

    window.addEventListener('popstate', handleWindowBack);
    return () => {
      window.removeEventListener('popstate', handleWindowBack);
    };
  }, []);

  return {
    paymentDetails,
    uploadedMedia,
    paymentState,
    selectedInvoiceItems,
    setUploadedMedia,
    handleFieldChange,
    handleBackState,
  };
};
