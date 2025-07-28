import {
  dispatch,
  ErrorVariants,
  getSellerWorkspaceId,
  MediaItem,
  PaymentDetailsMap,
  showToast,
  useAppSelector,
  usePublishToBotMutation,
} from '@zonofi/zono-money-store';
import { urlToFile } from '../../../helper';
import { v4 as uuidv4 } from 'uuid';
import { Dispatch, SetStateAction, useEffect } from 'react';
import { PaymentFieldKeys, PaymentModeType } from '../../../constants';
import { defaultPaymentDetails, paymentTypeFields } from '../../constant';
import moment from 'moment';
import dayjs from 'dayjs';

interface UseParseImageFileProps {
  setParseImage: Dispatch<SetStateAction<boolean>>;
  selectedMedia?: MediaItem;
  setPaymentState: Dispatch<
    SetStateAction<{
      paymentMode: PaymentModeType | null;
      paymentType: string;
    }>
  >;
  setPaymentDetails: React.Dispatch<React.SetStateAction<PaymentDetailsMap>>;
  setParseId: Dispatch<SetStateAction<number | undefined>>;
}

export const useParseImageFile = ({
  setParseImage,
  selectedMedia,
  setPaymentState,
  setPaymentDetails,
  setParseId,
}: UseParseImageFileProps) => {
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const [publishToBot, publishToBotRes] = usePublishToBotMutation();

  const parseImageFile = async (media: MediaItem) => {
    const formData = new FormData();
    const file = await urlToFile(media.path);

    const activity = {
      type: 'upload',
      intent: 'payment',
      conversation: { id: uuidv4() },
      workspaceId: sellerWorkspaceId,
      text: 'Payment',
      isParse: true,
    };
    formData.append('activity', JSON.stringify(activity));
    formData.append('file', file);
    publishToBot({
      sellerWorkspaceId,
      body: formData,
    });
  };

  useEffect(() => {
    if (publishToBotRes.isSuccess && publishToBotRes.data) {
      if (publishToBotRes.data?.paymentMode) {
        const { data } = publishToBotRes;
        const modeKey = Object.keys(PaymentModeType).find(
          (key) => key === data.paymentMode.toUpperCase()
        ) as keyof typeof PaymentModeType;
        const mode = PaymentModeType[modeKey];
        setPaymentState((prev) => ({
          ...prev,
          selectedPaymentMode: mode as PaymentModeType,
          paymentType: data.paymentType,
        }));

        const allFields = [
          ...defaultPaymentDetails,
          ...(paymentTypeFields[mode] || []),
        ];

        const extractedData: Record<string, string> = {};
        allFields.forEach((field) => {
          const value = data[field.key];

          switch (field.key) {
            case PaymentFieldKeys.PAYMENT_MODE:
              extractedData[field.key] = mode;
              break;

            case PaymentFieldKeys.PAYMENT_REFERENCE_CODE:
              extractedData[field.key] = data?.[field.key]
                ? data[field.key]
                : String(Date.now());
              break;
            case PaymentFieldKeys.AMOUNT_PAID:
              if (value) {
                extractedData[field.key] = String(value).replace(/^₹\s?/, '');
              }
              break;

            case PaymentFieldKeys.PAYMENT_DATE:
              if (value && value !== 'Invalid Date') {
                const parsed = moment(value, ['DD/MM/YYYY', 'YYYY-MM-DD']);
                extractedData[field.key] = parsed.isValid()
                  ? parsed.format('DD/MM/YYYY')
                  : '';
              } else {
                extractedData[field.key] = '';
              }
              break;

            case PaymentFieldKeys.PAYMENT_TIME:
              if (value) {
                const normalized = String(value).trim().toUpperCase();
                const parsed = dayjs(normalized, [
                  'HH:mm',
                  'h:mm A',
                  'hh:mm A',
                ]);
                extractedData[field.key] = parsed.isValid()
                  ? parsed.format('HH:mm')
                  : '';
              } else {
                extractedData[field.key] = '';
              }
              break;
            default:
              extractedData[field.key] = value ?? '';
          }
        });

        setPaymentDetails(extractedData);
        setParseId(selectedMedia?.id as number);
        setParseImage(false);
      } else {
        dispatch(
          showToast({
            message: 'Unable to parse, try again',
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
        setParseImage(false);
      }
    } else if (publishToBotRes.isError) {
      dispatch(
        showToast({
          message: 'Unable to parse, try again',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
      setParseImage(false);
    }
  }, [publishToBotRes]);

  return {
    parseImageFile,
  };
};
