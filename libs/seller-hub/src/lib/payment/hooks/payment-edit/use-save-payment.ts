import {
  clearSelectedItemsMap,
  CreatePaymentTransactionRequest,
  dispatch,
  ErrorVariants,
  getPaymentCustomerInfo,
  getSelectedItems,
  getWorkspaceId,
  PaymentDetailsMap,
  showToast,
  updateCollectPaymentSuccess,
  useAppSelector,
  useCreatePaymentTransactionMutation,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/zono-money-store';
import { PaymentModeType, SELLER_WEBAPP_ROUTES } from '../../../constants';
import { convertToISTDateTime } from '../../helper';
import { sanitizeValue } from '../../../helper';
import { Dispatch, SetStateAction, useEffect } from 'react';
import { isEmpty } from 'lodash';
import { UploadToS3 } from '@zonofi/common/functions/s3-upload';
import { useNavigate } from 'react-router-dom';
import { FileUploadOutput } from '@zonofi/common/types/interface';

const getPaymentModeKey = (value: string) => {
  const entry = Object.entries(PaymentModeType).find(
    ([key, val]) => val === value
  );
  return entry ? entry[0] : value;
};

interface UseSavePaymentProps {
  paymentDetails: PaymentDetailsMap;
  paymentId: string | undefined;
  paymentType: string;
  uploadedMedia: FileUploadOutput[];
  setSaveLoader: Dispatch<SetStateAction<boolean>>;
}

export const useSavePayment = ({
  paymentDetails,
  paymentId,
  paymentType,
  uploadedMedia,
  setSaveLoader,
}: UseSavePaymentProps) => {
  const navigate = useNavigate();
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const paymentCustomerInfo = useAppSelector(getPaymentCustomerInfo);
  const selectedInvoiceItems = useAppSelector(getSelectedItems);

  const [createPaymentTransaction, createPaymentTransactionResponse] =
    useCreatePaymentTransactionMutation();
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();

  const createPaymentPayload = () => {
    const paymentDate = convertToISTDateTime(
      String(paymentDetails.paymentDate ?? ''),
      String(paymentDetails.paymentTime ?? '')
    );

    const paymentMode = getPaymentModeKey(String(paymentDetails?.paymentMode));

    const payload: CreatePaymentTransactionRequest = {
      sellerWorkspaceId: sellerWorkspaceId,
      inviteId: sanitizeValue(paymentCustomerInfo?.inviteId),
      createdBy: paymentCustomerInfo?.createdBy,
      paymentDate: paymentDate,
      paymentMode: paymentMode,
      amountPaid: Number(String(paymentDetails?.amountPaid)?.replace(/,/g, '')),
      doctype: 'PYMNT',
      currencyCode: 'INR',
      bankReference: sanitizeValue(paymentDetails?.bankReference),
      bankName: sanitizeValue(paymentDetails?.bankName),
      bankAccountNumber: sanitizeValue(paymentDetails?.bankAccountNumber),
      upiId: sanitizeValue(paymentDetails?.upiId),
      paymentType: paymentType === 'ONLINE' ? 'ONLN' : 'OFLN',
      paymentRefCode: sanitizeValue(paymentDetails?.paymentRefCode),
      instrumentNumber: sanitizeValue(paymentDetails?.instrumentNumber),
      cardNumber: sanitizeValue(paymentDetails?.cardNumber),
      cardType: sanitizeValue(paymentDetails?.cardType),
      paymentProvider: sanitizeValue(paymentDetails?.paymentProvider),
      narration: sanitizeValue(paymentDetails?.narration),
      ...(paymentId ? { paymentTransactionId: paymentId } : {}),
    };

    if (selectedInvoiceItems && selectedInvoiceItems.length > 0) {
      payload.invoices = selectedInvoiceItems.map((invoice) => ({
        docNumber: invoice?.docNumber,
      }));
    }

    return payload;
  };

  const onSavePayment = async () => {
    setSaveLoader(true);
    const payload = createPaymentPayload();
    await createPaymentTransaction(payload);
  };

  const naviagteSuccess = () => {
    if (!paymentId) {
      dispatch(
        updateCollectPaymentSuccess({
          showSuccess: true,
          amount: Number(paymentDetails.amountPaid),
          customerName: String(paymentCustomerInfo?.customerName),
          mode: String(paymentDetails?.paymentMode),
        })
      );
    }
    dispatch(clearSelectedItemsMap());
    setSaveLoader(false);
    dispatch(
      showToast({
        canDisplay: true,
        message: paymentId
          ? 'Changes saved Successfully'
          : 'Payment created Successfully',
        responseStatus: 'Success',
        type: ErrorVariants.SUCCESS,
      })
    );
    if (new URL(document.referrer).hostname === window.location.hostname) {
      navigate(SELLER_WEBAPP_ROUTES.CONVERSATION_LIST);
    } else {
      navigate(-1);
    }
  };

  useEffect(() => {
    if (
      createPaymentTransactionResponse.isSuccess &&
      createPaymentTransactionResponse.data
    ) {
      if (uploadedMedia.length > 0) {
        uploadPaymentDocuments(createPaymentTransactionResponse.data?.id);
      } else {
        naviagteSuccess();
      }
    } else if (createPaymentTransactionResponse.isError) {
      setSaveLoader(false);
      dispatch(
        showToast({
          canDisplay: true,
          message: paymentId
            ? 'Failed to update payment'
            : 'Failed to create payment',
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [createPaymentTransactionResponse]);

  const uploadPaymentDocuments = async (id: string) => {
    try {
      const filesToUpload = uploadedMedia.filter(
        (file) => !(file?.uri as string)?.startsWith('https://')
      );
      if (filesToUpload.length === 0) return;

      const maxSequenceNo = uploadedMedia
        .filter((file) => (file?.uri as string)?.startsWith('https://'))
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
          workspaceId: sellerWorkspaceId,
          documentType: 'payment',
          entityId: id,
          mimeType: item?.type || 'image/jpeg',
          subType: 'transactions',
          sequenceNo: sequenceNo,
        }).unwrap();

        if (response?.presignedUrl && item.uri) {
          await UploadToS3(response.presignedUrl, {
            uri: item?.uri as string,
            type: item?.type || 'image/jpeg',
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
              message: 'Failed to upload file(s)',
              responseStatus: 'Error',
              type: ErrorVariants.DANGER,
            })
          );
        }, 100);
      }
    } finally {
      naviagteSuccess();
    }
  };

  return { onSavePayment };
};
