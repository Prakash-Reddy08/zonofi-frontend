import { useEffect } from 'react';
import {
  ChannelDetails,
  ErrorVariants,
  dispatch,
  getCurrentChannel,
  getUserData,
  getWorkspaceId,
  showToast,
  store,
  useCreatePaymentTransactionMutation,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import { Strings, ZONOAPPROUTES } from '../../../constants';
import { convertToUTC, sanitizeValue } from '../../../helpers';
import {
  MediaFileState,
  PaymentDataState,
  PaymentDetailsState,
  PaymentModeType,
} from '../../../types';
import { UploadToS3 } from '@zonofi/common';
import { useNavigation } from '@react-navigation/native';

interface UseUploadPaymentProps {
  paymentDetails: PaymentDetailsState;
  paymentState: PaymentDataState;
  mediaFileState: MediaFileState;
  setPaymentState: React.Dispatch<React.SetStateAction<PaymentDataState>>;
}

export const useUploadPayment = ({
  paymentDetails,
  paymentState,
  mediaFileState,
  setPaymentState,
}: UseUploadPaymentProps) => {
  const channel = getCurrentChannel(store.getState()) as ChannelDetails;
  const { customerId, sellerWorkspaceId, customerInfo } = channel;
  const user = getUserData(store.getState());
  const { id: userId } = user || {};
  const workspaceId = getWorkspaceId(store.getState());
  const navigation = useNavigation();

  const [createPaymentTransaction, createPaymentTransactionResponse] =
    useCreatePaymentTransactionMutation();
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();

  useEffect(() => {
    if (
      createPaymentTransactionResponse.isSuccess &&
      createPaymentTransactionResponse.data
    ) {
      if (mediaFileState?.selectedFile) {
        uploadPaymentDocuments(createPaymentTransactionResponse.data?.inviteId);
      } else {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
        setPaymentState((prev) => ({ ...prev, uploadPaymentLoader: false }));
      }
    } else if (createPaymentTransactionResponse.isError) {
      setPaymentState((prev) => ({ ...prev, uploadPaymentLoader: false }));

      dispatch(
        showToast({
          type: ErrorVariants.DANGER,
          message:
            createPaymentTransactionResponse?.error?.data?.message ||
            Strings.SOMETHING_WENT_WRONG,
          canDisplay: true,
          responseStatus: 'error',
        })
      );
    }
  }, [createPaymentTransactionResponse, mediaFileState?.selectedFile]);

  const uploadPaymentDocuments = async (inviteId: string) => {
    const payload = {
      workspaceId: workspaceId,
      documentType: 'payment',
      entityId: inviteId,
      mimeType: 'image/jpeg',
      subType: 'transactions',
    };
    const response = await uploadDocument(payload).unwrap();
    if (response?.presignedUrl) {
      const presignedUrl = response.presignedUrl;

      await UploadToS3(presignedUrl, {
        uri: String(mediaFileState?.selectedFile?.path),
        type: mediaFileState?.selectedFile?.mime || 'image/jpeg',
      })
        .then(() => {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
        })
        .finally(() => {
          setPaymentState((prev) => ({ ...prev, uploadPaymentLoader: false }));
        });
    }
  };

  const validatePaymentPayload = (paymentDetails: PaymentDetailsState) => {
    const errors = [];
    if (!paymentDetails.paymentDate || paymentDetails.paymentDate === 'N/A') {
      errors.push(`${Strings.PAYMENT_DATE} is required`);
    }
    if (!paymentDetails.amountPaid || paymentDetails.amountPaid === 'N/A') {
      errors.push(`${Strings.AMOUNT_PAID} is required`);
    }
    if (
      !paymentDetails.paymentRefCode ||
      paymentDetails.paymentRefCode === 'N/A'
    ) {
      errors.push(
        `${
          paymentState.selectedPaymentMode === Strings.UPI
            ? Strings.UTR_NO
            : Strings.PAYMENT_REFERENCE_CODE
        } is required`
      );
    }
    return errors;
  };

  const validationToast = (errors: any[]) => {
    const message = errors.join('\n');
    dispatch(
      showToast({
        type: ErrorVariants.DANGER,
        message: message,
        canDisplay: true,
        responseStatus: 'error',
      })
    );
  };

  const createPaymentPayload = () => {
    const amountPaid = Number(
      String(paymentDetails?.amountPaid).replace(/[^0-9.]/g, '')
    );

    let paymentDate = '';
    if (paymentDetails?.paymentDate) {
      if (paymentDetails?.paymentTime && paymentDetails.paymentTime !== 'N/A') {
        paymentDate = convertToUTC(
          String(paymentDetails.paymentDate),
          String(paymentDetails.paymentTime)
        );
      } else {
        const [day, month, year] = String(paymentDetails.paymentDate).split(
          '/'
        );
        paymentDate = `${year}-${month}-${day}T00:00:00Z`;
      }
    }

    const getPaymentModeKey = (value: string) => {
      const entry = Object.entries(PaymentModeType).find(
        ([key, val]) => val === value
      );
      return entry ? entry[0] : value;
    };

    const paymentModeKey = getPaymentModeKey(
      String(paymentDetails?.paymentMode)
    );

    const payload = {
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      buyerWorkspaceId: customerInfo?.invitedWorkspaceId || '',
      inviteId: String(customerId),
      createdBy: userId,
      paymentDate: paymentDate,
      amountPaid: amountPaid,
      allocatedAmount: amountPaid,
      currencyCode: 'INR',
      paymentMode: paymentModeKey,
      bankReference: sanitizeValue(paymentDetails?.bankReference),
      paymentRefCode: sanitizeValue(paymentDetails?.paymentRefCode),
      bankName: sanitizeValue(paymentDetails?.bankName),
      bankAccountNumber: sanitizeValue(paymentDetails?.bankAccountNumber),
      upiId: sanitizeValue(paymentDetails?.upiId),
      paymentType: paymentState.paymentType === 'ONLINE' ? 'ONLN' : 'OFLN',
      doctype: 'PYMNT',
    };

    return payload;
  };

  const onUploadPaymentPress = async () => {
    const validationErrors = validatePaymentPayload(paymentDetails);
    if (validationErrors.length) {
      validationToast(validationErrors);
      return;
    } else {
      setPaymentState((prev) => ({ ...prev, uploadPaymentLoader: true }));
      const payload = createPaymentPayload();
      await createPaymentTransaction(payload);
    }
  };

  return {
    onUploadPaymentPress,
  };
};
