import {
  PaymentActionMessage,
  PaymentModeEnum,
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  useAppSelector,
  useConfirmPaymentTransactionMutation,
  useLazyGetIndividualPaymentsQuery,
  useLazyGetInvoiceParsedDataQuery,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';
import { ReviewAcceptFormData, SelectedInvoices } from './interface';
import { usePublishMessage } from '@zonofi/chats-common';
import { FileUploadOutput, UploadToS3 } from '@zonofi/common';
import { Strings, getDocumentAsync, getFileSize } from '@zonofi/shared';
import { isEmpty } from 'lodash';
import uuid from 'react-native-uuid';
import axios from 'axios';

export const useReviewAndAcceptPaymentDrawer = ({
  onClose,
  paymentId,
  isOpen,
}: {
  onClose?: () => void;
  paymentId?: string;
  isOpen?: boolean;
}) => {
  const currentChannel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const { open, type, entityId } = useAppSelector(getChatActionDrawer);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [viewMode, setViewMode] = useState(false);
  const [selectedInvoices, setSelectedInvoices] = useState<SelectedInvoices[]>(
    []
  );
  const [uploadedFileDetails, setUploadedFileDetails] =
    useState<FileUploadOutput>();
  const [uploadError, setUploadError] = useState('');
  const [isPaymentProofOpen, setIsPaymentProofOpen] = useState<boolean>(false);
  const [formData, setFormData] = useState<ReviewAcceptFormData>({
    id: '',
    createdDate: '',
    updatedDate: '',
    sellerWorkspaceId: '',
    buyerWorkspaceId: '',
    inviteId: '',
    paymentDate: '',
    amountPaid: 0,
    allocatedAmount: 0,
    currencyCode: '',
    status: '',
    subStatus: '',
    paymentType: '',
    paymentMode: '',
    paymentProvider: '',
    proofOfPayment: '',
    approvedBy: '',
    createdBy: '',
    paymentRefCode: '',
    instrumentNumber: '',
    instrumentDate: '',
    bankName: '',
    bankAccountNumber: '',
    bankReference: '',
    channel: '',
    cardNumber: '',
    cardNetwork: '',
    cardType: '',
    bankCode: '',
    upiId: '',
    narration: '',
    source: '',
    isAllocated: false,
    teamMemberId: '',
    paymentInvoiceMap: [],
    paymentSettleMent: null,
    teamMemberName: '',
    statusCode: 0,
    responseStatus: '',
    doctype: '',
    clearingDate: '',
    url: '',
  });

  const [getPaymentDetailsAPI, getPaymentDetailsAPIResponse] =
    useLazyGetIndividualPaymentsQuery();
  const [confirmPaymentTransactionAPI, confirmPaymentTransactionAPIResponse] =
    useConfirmPaymentTransactionMutation();
  const [parseImageAPI, parseImageAPIResponse] =
    useLazyGetInvoiceParsedDataQuery();
  const [uploadPaymentImageAPI] = useUploadWorkspaceDocumentsMutation();

  const { publishMessage, publishBotMessage } = usePublishMessage();

  const onCloseDrawer = () => {
    dispatch(closeChatActionDrawer());
    onClose && onClose();
  };

  const onUpdateValue = (key: string, value: any) => {
    setFormData((prevState) => {
      return {
        ...prevState,
        [key]: value,
      };
    });
  };

  const onConfirmPayment = () => {
    let isConfirmAllowed = true;
    fieldPaymentModeMapping[formData?.paymentMode as PaymentModeEnum]?.map(
      (item, index) => {
        if (
          item?.fieldKey !== 'narration' &&
          formData?.[item?.fieldKey] === null
        ) {
          isConfirmAllowed = false;
        }
      }
    );
    if (isConfirmAllowed) {
      confirmPaymentTransactionAPI({
        sellerWorkspaceId: formData?.sellerWorkspaceId,
        buyerWorkspaceId: formData?.buyerWorkspaceId,
        inviteId: formData?.inviteId,
        createdBy: formData?.createdBy,
        paymentDate: formData?.paymentDate,
        amountPaid: Number(formData?.amountPaid),
        currencyCode: formData?.currencyCode,
        paymentMode: formData?.paymentMode,
        paymentType: formData?.paymentType,
        doctype: formData?.doctype,
        paymentRefCode: formData?.paymentRefCode,
        narration: formData?.narration,
        invoices: selectedInvoices?.map((i) => {
          return {
            docNumber: i?.docNumber,
            referenceInvoiceNumber: i?.referenceInvoiceNumber,
          };
        }),
      });
    }
  };

  const onRejectPayment = async () => {
    const botMsgData: PaymentActionMessage = {
      type: 'reject',
      intent: 'payment',
      conversation: { id: currentChannel?.customerId || '' },
      channelId: currentChannel?.id || '',
      inviteId: currentChannel?.customerId || '',
      workspaceId: workspaceId,
      text: 'Reject Payment',
      paymentId: formData?.id,
    };
    const onSuccess = () => {
      onCloseDrawer();
    };
    await publishBotMessage(workspaceId, botMsgData, onSuccess);
  };

  const onPaymentProofClick = () => {
    setIsPaymentProofOpen(!isPaymentProofOpen);
  };

  const fieldPaymentModeMapping = useMemo(
    () => ({
      [PaymentModeEnum.CASH]: [
        { fieldName: 'Reference Number', fieldKey: 'bankReference' },
        { fieldName: 'Narration', fieldKey: 'narration' },
      ],
      [PaymentModeEnum.UPI]: [
        { fieldName: 'UPI ID', fieldKey: 'upiId' },
        { fieldName: 'UTR No', fieldKey: 'bankReference' },
        // { fieldName: 'Reference Number', fieldKey: 'referenceTransactionNumber' },
        { fieldName: 'Narration', fieldKey: 'narration' },
      ],
      BNTR: [
        { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
        { fieldName: 'Bank Name', fieldKey: 'bankName' },
        { fieldName: 'Account Number', fieldKey: 'bankAccountNumber' },
        { fieldName: 'Narration', fieldKey: 'narration' },
      ],
      [PaymentModeEnum.ONLINE]: [
        { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
        { fieldName: 'Bank Name', fieldKey: 'bankName' },
        { fieldName: 'Account Number', fieldKey: 'bankAccountNumber' },
        { fieldName: 'Narration', fieldKey: 'narration' },
      ],
      [PaymentModeEnum.WALLET]: [
        { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
        { fieldName: 'Bank Name', fieldKey: 'bankName' },
        { fieldName: 'Account Number', fieldKey: 'bankAccountNumber' },
        { fieldName: 'Narration', fieldKey: 'narration' },
      ],
      [PaymentModeEnum.NET_BANKING]: [
        { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
        { fieldName: 'Bank Name', fieldKey: 'bankName' },
        { fieldName: 'Account Number', fieldKey: 'bankAccountNumber' },
        { fieldName: 'Narration', fieldKey: 'narration' },
      ],
      [PaymentModeEnum.CREDIT_CARD]: [
        { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
        { fieldName: 'Bank Name', fieldKey: 'bankName' },
        { fieldName: 'Account Number', fieldKey: 'bankAccountNumber' },
        { fieldName: 'Narration', fieldKey: 'narration' },
      ],
      CHQ: [
        { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
        { fieldName: 'Bank Name', fieldKey: 'bankName' },
        { fieldName: 'Account Number', fieldKey: 'bankAccountNumber' },
        { fieldName: 'Narration', fieldKey: 'narration' },
      ],
      DD: [
        { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
        { fieldName: 'Bank Name', fieldKey: 'bankName' },
        { fieldName: 'Account Number', fieldKey: 'bankAccountNumber' },
        { fieldName: 'Narration', fieldKey: 'narration' },
      ],
      CREDIT_NOTE: [
        { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
        { fieldName: 'Bank Name', fieldKey: 'bankName' },
        { fieldName: 'Account Number', fieldKey: 'bankAccountNumber' },
        { fieldName: 'Narration', fieldKey: 'narration' },
      ],
    }),
    []
  );

  const checkIfValidFile = (file: File) => {
    if (!['application/pdf', 'image/jpeg', 'image/png'].includes(file.type)) {
      return false;
    }
    const fileNameParts = file.name.split('.');
    if (fileNameParts.length >= 2) return true;
    const regex = /^(?=.*[0-9\s/-])[a-zA-Z0-9\s/-]+$/;
    const valid = regex.test(fileNameParts[fileNameParts.length - 2]);
    return valid;
  };

  async function urlToFile(url) {
    const response = await axios.get(url, {
      method: 'get',
      responseType: 'blob',
    });
    return response.data;
  }

  const onUpload = async () => {
    const result = await getDocumentAsync({
      type: '*',
      multiple: false,
    });
    if (result) {
      if (result.type === 'success' && result?.output) {
        setUploadedFileDetails(result?.output[0]);

        let file = result?.output[0];
        const fileSize = getFileSize(file.size);
        if (fileSize.size > 5 && fileSize.unit === 'mb') {
          setUploadError(Strings.FILE_SIZE_EXCEEDED_ERROR);
        } else if (!checkIfValidFile(file?.file)) {
          setUploadError(Strings.INVALID_LIMITED_FORMATS_ERROR);
        } else {
          setUploadError('');
        }
      }
    }
  };

  const parseImage = async () => {
    if (!uploadedFileDetails?.file && formData.url) {
      const file = await urlToFile(formData.url).then((file) => {
        return file; // File object
      });
      const formData1 = new FormData();
      const activity = {
        type: 'upload',
        intent: 'payment',
        conversation: { id: uuid.v4() },
        channelId: currentChannel?.id,
        inviteId: currentChannel?.customerId,
        workspaceId: workspaceId,
        sellerInviteId: currentChannel?.customerId,
        text: 'Payment',
        isParse: true,
      };
      formData1.append('activity', JSON.stringify(activity));
      formData1.append('file', file);
      parseImageAPI({
        sellerWorkspaceId: workspaceId,
        body: formData1,
      });
    } else if (uploadedFileDetails?.file) {
      setFormData((prevState) => {
        return {
          ...prevState,
          url: URL.createObjectURL(uploadedFileDetails?.file),
        };
      });

      const formData = new FormData();
      const activity = {
        type: 'upload',
        intent: 'payment',
        conversation: { id: uuid.v4() },
        channelId: currentChannel?.id,
        inviteId: currentChannel?.customerId,
        workspaceId: workspaceId,
        sellerInviteId: currentChannel?.customerId,
        text: 'Payment',
        isParse: true,
      };
      formData.append('activity', JSON.stringify(activity));
      formData.append('file', uploadedFileDetails?.file);
      parseImageAPI({
        sellerWorkspaceId: workspaceId,
        body: formData,
      });
    }
  };

  useEffect(() => {
    if (open || isOpen) {
      getPaymentDetailsAPI({
        paymentId: entityId || paymentId || '',
        includeSettlement: true,
        workspaceId: selectedPrincipal.customerId,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
      });
    }
  }, [open, paymentId, entityId, isOpen]);

  useEffect(() => {
    if (getPaymentDetailsAPIResponse?.isSuccess) {
      setFormData((prevState) => {
        return {
          ...prevState,
          ...getPaymentDetailsAPIResponse?.data,
        };
      });
      //@ts-ignore
      let temp: SelectedInvoices[] =
        getPaymentDetailsAPIResponse?.data?.paymentInvoiceMap?.map((i) => {
          return {
            ...i,
            ...i?.invoice,
            outstandingAmount: 0,
            remainingAmount: 0,
            adjustedAmount: 0,
          };
        });
      console.log('temp: ', temp);
      setSelectedInvoices([...temp]);
      // if (
      //   getPaymentDetailsAPIResponse?.data?.status?.includes(
      //     PaymentStatusCode.SENT
      //   )
      // ) {
      //   setViewMode(false);
      // }
    }
  }, [getPaymentDetailsAPIResponse]);

  useEffect(() => {
    if (confirmPaymentTransactionAPIResponse?.isSuccess) {
      if (uploadedFileDetails) {
        uploadPaymentImageAPI({
          workspaceId: formData?.sellerWorkspaceId || workspaceId,
          documentType: 'payment',
          entityId: formData?.id,
          mimeType: uploadedFileDetails?.file?.type,
          subType: 'transactions',
        })
          .unwrap()
          ?.then((response) => {
            if (response?.presignedUrl) {
              const presignedUrl = response.presignedUrl;
              try {
                UploadToS3(presignedUrl, {
                  uri: uploadedFileDetails?.uri?.toString() || '',
                  type: uploadedFileDetails?.file?.type || '',
                })?.then(() => {
                  onCloseDrawer();
                });
              } catch (e) {
                console.log('error', e);
                onCloseDrawer();
              } finally {
                onCloseDrawer();
              }
            }
          });
      } else {
        onCloseDrawer();
      }
    }
  }, [confirmPaymentTransactionAPIResponse]);

  useEffect(() => {
    parseImage();
  }, [uploadedFileDetails]);

  useEffect(() => {
    if (parseImageAPIResponse?.isSuccess) {
      setFormData((prevState) => {
        return {
          ...prevState,
          ...parseImageAPIResponse?.data,
          amountPaid: Number(parseImageAPIResponse?.data?.amountPaid),
        };
      });
    }
  }, [parseImageAPIResponse]);

  return {
    formData,
    isLoading:
      getPaymentDetailsAPIResponse?.isLoading ||
      getPaymentDetailsAPIResponse?.isFetching,
    isPaymentProofOpen,
    onPaymentProofClick,
    onUpdateValue,
    selectedInvoices,
    setSelectedInvoices,
    onConfirmPayment,
    onRejectPayment,
    onCloseDrawer,
    viewMode,
    isConfirming: confirmPaymentTransactionAPIResponse?.isLoading,
    getPaymentDetailsAPIResponse,
    fieldPaymentModeMapping,
    onUpload,
    uploadError,
    isImageParsing: parseImageAPIResponse?.isLoading,
    parseImage,
  };
};
