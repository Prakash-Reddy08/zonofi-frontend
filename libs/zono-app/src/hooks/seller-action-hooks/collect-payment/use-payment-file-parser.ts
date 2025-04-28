import {
  ChannelDetails,
  ErrorVariants,
  dispatch,
  getCurrentChannel,
  getUserData,
  getWorkspace,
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
  const { id: channelId, customerId, sellerWorkspaceId } = channel || {};
  const user = getUserData(store.getState());
  const { inviteId } = user || {};
  const workspace = getWorkspace(store.getState());
  const { spaceName = '', id: workspaceId } = workspace || {};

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
        } else if (field.key === PaymentFieldKeys.PAYMENT_REFERENCE_CODE) {
          const prefix = spaceName.slice(0, 3).toUpperCase();
          const timestamp = String(Date.now()).slice(0, 10);
          extractedData[field.key] = `${prefix}${timestamp}`;
        } else if (
          field.key === PaymentFieldKeys.AMOUNT_PAID &&
          res[field.key]
        ) {
          const amountValue = res[field.key];
          extractedData[field.key] = `${formatToIndianCurrency(amountValue)}`;
        } else if (field.key === PaymentFieldKeys.PAYMENT_DATE) {
          if (res[field.key] === 'Invalid Date') {
            extractedData[field.key] = '';
          } else {
            extractedData[field.key] = moment(res[field.key]).format(
              'DD/MM/YYYY'
            );
          }
        } else if (field.key === PaymentFieldKeys.PAYMENT_TIME) {
          extractedData[field.key] = res[field.key]
            ? formatTo12Hour(res[field.key])
            : '';
        } else {
          extractedData[field.key] = res[field.key] || '';
        }
      });

      setPaymentDetails(extractedData);
      setMediaFileState((prev) => ({
        ...prev,
        isParsingLoader: false,
        isParse: true,
        parseId: String(mediaFileState.selectedFile?.id),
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
      parseId: '',
    }));
  };

  return {
    parsePaymentFile,
  };
};
