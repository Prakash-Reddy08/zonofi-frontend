import {
  dispatch,
  ErrorVariants,
  FieldState,
  getWorkspaceId,
  showToast,
  updateEditPaymentDetails,
  useAppSelector,
  usePublishToBotMutation,
} from '@zonofi/zono-money-store';
import { v4 as uuidv4 } from 'uuid';
import { Dispatch, SetStateAction, useEffect } from 'react';
import { PaymentFieldKeys, PaymentModeType } from '../../../constants';
import { defaultPaymentDetails, paymentTypeFields } from '../../constant';
import moment from 'moment';
import dayjs from 'dayjs';
import { FileUploadOutput } from '@zonofi/common/types/interface';
import { getCurrencySign } from '@zonofi/common/functions/format-amount';

interface UseParseImageFileProps {
  setPaymentState: Dispatch<
    SetStateAction<{
      paymentMode: PaymentModeType | null;
      paymentType: string;
    }>
  >;
  setImageParseState: Dispatch<
    SetStateAction<{
      shouldParseImage: boolean;
      imageIdToParse?: number;
    }>
  >;
  selectedMedia?: FileUploadOutput;
  uploadedMedia?: FileUploadOutput[];
}

export const useParseImageFile = ({
  selectedMedia,
  setPaymentState,
  setImageParseState,
  uploadedMedia,
}: UseParseImageFileProps) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [publishToBot, publishToBotRes] = usePublishToBotMutation();

  const parseImageFile = async (media: FileUploadOutput) => {
    const formData = new FormData();

    const activity = {
      type: 'upload',
      intent: 'payment',
      conversation: { id: uuidv4() },
      workspaceId: sellerWorkspaceId,
      text: 'Payment',
      isParse: true,
    };
    formData.append('activity', JSON.stringify(activity));
    formData.append('file', media?.file);
    publishToBot({
      sellerWorkspaceId,
      body: formData,
    });
  };

  useEffect(() => {
    if (publishToBotRes.isSuccess && publishToBotRes.data) {
      const { data } = publishToBotRes;

      if (data?.paymentMode) {
        const modeKey = Object.keys(PaymentModeType).find(
          (key) => key === data.paymentMode.toUpperCase()
        ) as keyof typeof PaymentModeType;

        const mode = PaymentModeType[modeKey] || data?.paymentMode;

        setPaymentState((prev) => ({
          ...prev,
          paymentMode: mode as PaymentModeType,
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
              extractedData[field.key] = value ? value : String(Date.now());
              break;

            case PaymentFieldKeys.AMOUNT_PAID:
              if (value) {
                const symbol = getCurrencySign() || '';
                const escaped = symbol.replace(
                  /[-\\/\\^$*+?.()|[\\]{}]/g,
                  '\\$&'
                );
                extractedData[field.key] = String(value).replace(
                  new RegExp(`^${escaped}\\s?`),
                  ''
                );
              } else {
                extractedData[field.key] = '';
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

        const fieldStateArray: FieldState[] = allFields.map((field) => ({
          ...field,
          value: extractedData[field.key] ?? '',
        }));

        dispatch(
          updateEditPaymentDetails({
            paymentDetails: fieldStateArray,
            paymentMedia: uploadedMedia ? uploadedMedia : [],
            paymentInvoice: [],
          })
        );

        setImageParseState({
          shouldParseImage: false,
          imageIdToParse: selectedMedia?.lastModified,
        });
      } else {
        dispatch(
          showToast({
            message: 'Unable to parse, try again',
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Error',
          })
        );
        setImageParseState((prev) => ({
          ...prev,
          shouldParseImage: false,
        }));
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
      setImageParseState((prev) => ({
        ...prev,
        shouldParseImage: false,
      }));
    }
  }, [publishToBotRes]);

  return {
    parseImageFile,
  };
};
