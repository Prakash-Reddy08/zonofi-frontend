import { useEffect } from 'react';
import {
  useAppSelector,
  getEditPaymentDetails,
  getSelectedItems,
  updateSelectedItemsMap,
  PaymentDetailsMap,
  clearSelectedItemsMap,
  clearEditPaymentDetails,
} from '@zonofi/zono-money-store';
import dayjs from 'dayjs';
import { isEmpty } from 'lodash';
import { dispatch } from '@zonofi/zono-money-store';
import {
  PaymentFieldKeys,
  PaymentModeType,
  SELLER_WEBAPP_ROUTES,
} from '../../../constants';
import { useNavigate } from 'react-router-dom';
import { getCurrencySign } from '@zonofi/common/functions/format-amount';

export const useInitializePaymentData = ({
  setPaymentDetails,
  setPaymentState,
  setUploadedMedia,
}: {
  setPaymentDetails: React.Dispatch<React.SetStateAction<PaymentDetailsMap>>;
  setPaymentState: React.Dispatch<
    React.SetStateAction<{
      paymentMode: PaymentModeType | null;
      paymentType: string;
    }>
  >;
  setUploadedMedia: React.Dispatch<React.SetStateAction<any[]>>;
}) => {
  const navigate = useNavigate();

  const paymentData = useAppSelector(getEditPaymentDetails);
  const selectedInvoiceItems = useAppSelector(getSelectedItems);

  useEffect(() => {
    if (paymentData?.paymentDetails?.length > 0) {
      const initialData: PaymentDetailsMap = {};

      paymentData.paymentDetails.forEach((field) => {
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
              const symbol = getCurrencySign() || '';
              const escaped = symbol.replace(/[-\\/\\^$*+?.()|[\]{}]/g, '\\$&');
              value = value.replace(new RegExp(`^${escaped}\\s?`), '');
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

  const handleBackState = () => {
    dispatch(clearSelectedItemsMap());
    dispatch(clearEditPaymentDetails());
    if (new URL(document.referrer).hostname === window.location.hostname) {
      navigate(SELLER_WEBAPP_ROUTES.CONVERSATION_LIST);
    } else {
      navigate(-1);
    }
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

  return { handleBackState };
};
