import { useEffect } from 'react';
import {
  ChannelDetails,
  CreatePaymentTransactionRequest,
  ErrorVariants,
  Invoice,
  dispatch,
  getAllSelectedItems,
  getCurrentChannel,
  getUserData,
  getWorkspaceId,
  showToast,
  store,
  updateAllSelectedItem,
  useAppSelector,
  useCreatePaymentTransactionMutation,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import { ZONOAPPROUTES } from '../../../constants';
import { convertToUTC, sanitizeValue } from '../../../helpers';
import {
  Encoding,
  MediaState,
  PaymentDataState,
  PaymentDetailsState,
  PaymentModeType,
} from '../../../types';
import { UploadToS3 } from '@zonofi/common';
import { useNavigation } from '@react-navigation/native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import { isEmpty } from 'lodash';
import { Strings } from '../../../locales';

interface UseUploadPaymentProps {
  mediaState: MediaState;
  paymentDetails: PaymentDetailsState;
  paymentState: PaymentDataState;
  setPaymentState: React.Dispatch<React.SetStateAction<PaymentDataState>>;
  isEdit?: boolean;
  paymentId?: string;
  customer_Id?: string;
}

export const useUploadPayment = ({
  mediaState,
  paymentDetails,
  paymentState,
  setPaymentState,
  isEdit = false,
  paymentId = '',
  customer_Id = '',
}: UseUploadPaymentProps) => {
  const channel = getCurrentChannel(store.getState()) as ChannelDetails;
  const { customerId, sellerWorkspaceId, customerInfo } = channel || {};
  const user = getUserData(store.getState());
  const { id: userId } = user || {};
  const workspaceId = getWorkspaceId(store.getState());
  const navigation = useNavigation();
  const invoicesSelected: Invoice[] = useAppSelector(getAllSelectedItems);

  const [createPaymentTransaction, createPaymentTransactionResponse] =
    useCreatePaymentTransactionMutation();
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();

  useEffect(() => {
    if (
      createPaymentTransactionResponse.isSuccess &&
      createPaymentTransactionResponse.data
    ) {
      if (mediaState.files.length > 0) {
        uploadPaymentDocuments(createPaymentTransactionResponse.data?.id);
      } else {
        setPaymentState((prev) => ({ ...prev, uploadPaymentLoader: false }));
        navigateToConversation(createPaymentTransactionResponse.data?.id);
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
  }, [createPaymentTransactionResponse, mediaState.files]);

  const navigateToConversation = (payment_Id: string) => {
    dispatch(updateAllSelectedItem({}));
    if (isEdit) {
      setTimeout(() => {
        dispatch(
          showToast({
            message: Strings.CHANGES_SAVED,
            canDisplay: true,
            responseStatus: 'success',
            type: ErrorVariants.SUCCESS,
          })
        );
      }, 100);
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
        screen: ZONOAPPROUTES.PAYMENT_DETAILS_SCREEN,
        params: {
          id: payment_Id,
          ...(customer_Id ? { screen: ZONOAPPROUTES.DAYBOOK_SCREEN } : {}),
        },
      });
    } else {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
    }
  };

  const uploadPaymentDocuments = async (payment_Id: string) => {
    try {
      const filesToUpload = mediaState.files.filter(
        (file) => !file.path.startsWith('https://')
      );
      if (filesToUpload.length === 0) return;

      const maxSequenceNo = mediaState.files
        .filter((file) => file.path.startsWith('https://'))
        .reduce((max, file) => {
          const sequenceMatch = file.name.match(/^(\d+)\//);
          if (sequenceMatch) {
            const currentSeq = parseInt(sequenceMatch[1], 10);
            return Math.max(max, isNaN(currentSeq) ? 0 : currentSeq);
          }
          return max;
        }, 0);

      const uploadPromises = filesToUpload.map(async (item, index) => {
        const sequenceNo = (maxSequenceNo + index + 1).toString();
        const response = await uploadDocument({
          workspaceId,
          documentType: 'payment',
          entityId: payment_Id,
          mimeType: item?.mime || 'image/jpeg',
          subType: 'transactions',
          sequenceNo: sequenceNo,
        }).unwrap();

        const fileData = await ReactNativeBlobUtil.fs.readFile(
          item?.path,
          Encoding.BASE_64
        );

        if (response?.presignedUrl && fileData) {
          await UploadToS3(response.presignedUrl, {
            uri: fileData,
            type: item?.mime || 'image/jpeg',
          });
        }
      });

      await Promise.all(uploadPromises);
    } catch (error) {
      if (!isEmpty(error)) {
        setTimeout(() => {
          dispatch(
            showToast({
              canDisplay: true,
              message: Strings.FAILED_TO_UPLOAD,
              responseStatus: 'Warning',
              type: ErrorVariants.WARNING,
            })
          );
        }, 100);
      }
    } finally {
      setPaymentState((prev) => ({ ...prev, uploadPaymentLoader: false }));
      navigateToConversation(payment_Id);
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

  const validationToast = (errors: string[]) => {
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

    const payload: CreatePaymentTransactionRequest = {
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      buyerWorkspaceId: customerInfo?.invitedWorkspaceId || '',
      inviteId: customerId ? String(customerId) : customer_Id,
      createdBy: userId,
      paymentDate: paymentDate,
      amountPaid: amountPaid,
      allocatedAmount: amountPaid,
      paymentMode: paymentModeKey,
      bankReference: sanitizeValue(paymentDetails?.bankReference),
      bankName: sanitizeValue(paymentDetails?.bankName),
      bankAccountNumber: sanitizeValue(paymentDetails?.bankAccountNumber),
      upiId: sanitizeValue(paymentDetails?.upiId),
      paymentType: paymentState.paymentType === 'ONLINE' ? 'ONLN' : 'OFLN',
      paymentRefCode: sanitizeValue(paymentDetails?.paymentRefCode),
      instrumentNumber: sanitizeValue(paymentDetails?.instrumentNumber),
      cardNumber: sanitizeValue(paymentDetails?.cardNumber),
      cardType: sanitizeValue(paymentDetails?.cardType),
      paymentProvider: sanitizeValue(paymentDetails?.paymentProvider),
      narration: sanitizeValue(paymentDetails?.narration),
      doctype: 'PYMNT',
      currencyCode: 'INR',
      ...(isEdit && { paymentTransactionId: paymentId }),
    };

    // Add invoices if there are any selected
    if (invoicesSelected && invoicesSelected.length > 0) {
      payload.invoices = invoicesSelected.map((invoice) => ({
        docNumber: invoice?.docNumber,
      }));
    }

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
