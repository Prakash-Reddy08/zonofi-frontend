import {
  ChannelDetails,
  ErrorVariants,
  dispatch,
  getCurrentChannel,
  getUserData,
  getWorkspaceId,
  showToast,
  store,
} from '@zonofi/seller-rtk-store';
import {
  UploadFileToBotApi,
  formatTo12Hour,
  formatToIndianCurrency,
} from '../../../helpers';
import { v4 as uuidv4 } from 'uuid';
import { Strings } from '../../../constants';
import {
  MediaFileState,
  PaymentDataState,
  PaymentDetailsState,
  PaymentFieldKeys,
  PaymentModeType,
} from '../../../types';
import {
  defaultPaymentDetails,
  paymentTypeFields,
} from '../../../seller-action-stack';
import moment from 'moment';

interface UsePaymentFileParserProps {
  mediaFileState: MediaFileState;
  setPaymentState: React.Dispatch<React.SetStateAction<PaymentDataState>>;
  setPaymentDetails: React.Dispatch<React.SetStateAction<PaymentDetailsState>>;
  setMediaFileState: React.Dispatch<React.SetStateAction<MediaFileState>>;
}

export const usePaymentFileParser = ({
  mediaFileState,
  setPaymentState,
  setPaymentDetails,
  setMediaFileState,
}: UsePaymentFileParserProps) => {
  const channel = getCurrentChannel(store.getState()) as ChannelDetails;
  const { id: channelId, customerId, sellerWorkspaceId } = channel;
  const user = getUserData(store.getState());
  const { inviteId } = user || {};
  const workspaceId = getWorkspaceId(store.getState());

  const parsePaymentFile = async () => {
    const file = {
      fileSource: String(mediaFileState.selectedFile?.path),
      contentType: String(mediaFileState.selectedFile?.mime) || 'image/jpeg',
    };
    const activity = {
      type: 'upload',
      intent: 'payment',
      conversation: { id: uuidv4() },
      channelId: channelId,
      inviteId: customerId,
      workspaceId: workspaceId,
      sellerInviteId: inviteId,
      text: 'Payment',
      isParse: true,
    };
    console.log('file-=-=-=-=-=-<>>>', file);

    await UploadFileToBotApi(
      sellerWorkspaceId || workspaceId,
      file,
      activity,
      onSuccess,
      onError
    );
  };

  const onSuccess = (res: any) => {
    if (res?.paymentMode) {
      const modeKey = Object.keys(PaymentModeType).find(
        (key) => key === res.paymentMode.toUpperCase()
      ) as keyof typeof PaymentModeType;
      const mode = PaymentModeType[modeKey];
      setPaymentState((prev) => ({
        ...prev,
        selectedPaymentMode: mode as PaymentModeType,
        paymentType: res.paymentType,
      }));

      const allFields = [
        ...defaultPaymentDetails,
        ...(paymentTypeFields[mode] || []),
      ];

      const extractedData: Record<string, string> = {};
      allFields.forEach((field) => {
        if (field.key === PaymentFieldKeys.PAYMENT_MODE) {
          extractedData[field.key] = mode;
        } else if (
          field.key === PaymentFieldKeys.AMOUNT_PAID &&
          res[field.key]
        ) {
          const amountValue = res[field.key];
          extractedData[field.key] = amountValue.includes(Strings.RUPEE_SIGN)
            ? amountValue
            : `${Strings.RUPEE_SIGN} ${formatToIndianCurrency(amountValue)}`;
        } else if (field.key === PaymentFieldKeys.PAYMENT_DATE) {
          if (res[field.key] === 'Invalid Date') {
            extractedData[field.key] = 'N/A';
          } else {
            extractedData[field.key] = moment(res[field.key]).format(
              'DD/MM/YYYY'
            );
          }
        } else if (field.key === PaymentFieldKeys.PAYMENT_TIME) {
          extractedData[field.key] = formatTo12Hour(res[field.key]);
        } else {
          extractedData[field.key] = res[field.key] || 'N/A';
        }
      });

      setPaymentDetails(extractedData);
      setMediaFileState((prev) => ({
        ...prev,
        isParsingLoader: false,
        isParse: true,
      }));
    }
  };

  const onError = () => {
    dispatch(
      showToast({
        message: Strings.NOT_ABLE_PARSE,
        type: ErrorVariants.DANGER,
        canDisplay: true,
        responseStatus: 'Error',
      })
    );
    setMediaFileState((prev) => ({
      ...prev,
      isParsingLoader: false,
      isParse: false,
    }));
  };

  return {
    parsePaymentFile,
  };
};
