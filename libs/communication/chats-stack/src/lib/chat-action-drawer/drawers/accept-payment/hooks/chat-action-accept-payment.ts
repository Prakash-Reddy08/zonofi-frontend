import {
  useGetCurrentChannelData,
  usePublishMessage,
} from '@zonofi/chats-common';
import {
  ChatActionType,
  FileUploadOutput,
  PaymentMessage,
  UploadToS3,
} from '@zonofi/common';
import {
  PaymentActionMessage,
  PaymentModeEnum,
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getPaymentType,
  getPrincipalWorkspaceDetails,
  getSelectedMessage,
  getUserData,
  getWorkspaceId,
  updateSelectedMessage,
  useAppSelector,
  useCreatePaymentTransactionMutation,
  useLazyGetIndividualPaymentsQuery,
  useLazyGetInvoiceParsedDataQuery,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import {
  Strings,
  ThemeContext,
  ToastType,
  TostMsg,
  getDocumentAsync,
  getFileSize,
  UploadFileToBotApi,
} from '@zonofi/shared';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import _ from 'lodash';
import { usePubNub } from 'pubnub-react';
import { useContext, useState, useEffect, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';

dayjs.extend(utc);
export interface PaymentDetails {
  bankTransactionId: string;
  upiTransactionId: string;
  paymentAmount: any;
  paymentMode: string;
  paymentDate: any;
  upiId: string;
  narration?: string;
  bankName?: string;
  bankAccountNumber?: string;
  instrumentNumber?: string;
  bankReference?: string;
  paymentRefCode?: string;
  billNumber?: string;
  referenceTransactionNumber?: string;
}

export const paymentIntitalProps = {
  bankTransactionId: '',
  upiTransactionId: '',
  paymentAmount: 0,
  paymentMode: '',
  paymentDate: '',
  upiId: '',
};
const ALLOWED_FILE_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];

export const useAcceptPayment = () => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const [isPaymentEdit, setIsPaymentEdit] = useState(false);
  const [fetch, response] = useLazyGetIndividualPaymentsQuery();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [paymentDetails, setPaymentDetails] =
    useState<PaymentDetails>(paymentIntitalProps);
  const [errorInput, setErrorInput] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [fetchPaymentParsedData, paymentParsedDataResponse] =
    useLazyGetInvoiceParsedDataQuery();
  const [createPaymentTransaction, createPaymentTransactionResponse] =
    useCreatePaymentTransactionMutation();
  const [uploadPaymentImageAPI, uploadPaymentImageAPIResponse] =
    useUploadWorkspaceDocumentsMutation();
  const user = useAppSelector(getUserData);
  const { id: userId, inviteId } = user || {};
  const [uploadedFileDetails, setUploadedFileDetails] =
    useState<FileUploadOutput>();
  const currentChannel = useAppSelector(getCurrentChannel);
  const [fileLoading, setIsFileLoading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<FileUploadOutput[]>([]);
  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });
  const { channelId, sellerWorkspaceId, customerId, customerDetails } =
    useGetCurrentChannelData();
  const { publishBotMessage } = usePublishMessage();
  const { action, envelope } = useAppSelector(getSelectedMessage) || {};
  const { channel, timetoken, message } = envelope || {};
  const { _id: messageId, data } = message || {};
  const paymentType = useAppSelector(getPaymentType) ?? '';
  const pubnub = usePubNub();

  const [mediafile, setMediafile] = useState<{
    fileSource: any;
    contentType: string;
  }>({ fileSource: '', contentType: '' });

  const checkIfValidFile = (file: File) => {
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      return false;
    }
    const fileNameParts = file.name.split('.');
    if (fileNameParts.length >= 2) return true;
    const regex = /^(?=.*[0-9\s/-])[a-zA-Z0-9\s/-]+$/;
    const valid = regex.test(fileNameParts[fileNameParts.length - 2]);
    return valid;
  };
  const convertToUTC = (date: dayjs.Dayjs): string => {
    if (!dayjs.isDayjs(date)) {
      throw new Error('Invalid date. Please provide a valid Dayjs object.');
    }
    return date.utc().format(); // Converts to UTC and formats as an ISO 8601 string
  };

  const createPaymentPayload = (isEdit: boolean) => {
    const requiredFields =
      fieldPaymentModeMapping[paymentDetails?.paymentMode as PaymentModeEnum] ||
      [];
    console.log('actionDrawer checking generated payload ', actionDrawer);
    const payload = {
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      buyerWorkspaceId: customerDetails?.invitedWorkspaceId,
      inviteId: String(customerId),
      createdBy: userId,
      paymentDate: convertToUTC(paymentDetails?.paymentDate),
      amountPaid: Number(paymentDetails?.paymentAmount, true),
      allocatedAmount: response?.data?.allocatedAmount,
      currencyCode: 'INR',
      paymentMode: paymentDetails?.paymentMode,
      paymentType: paymentType === 'ONLINE' ? 'ONLN' : 'OFLN',
      doctype: 'PYMNT',
      paymentRefCode:
        paymentDetails?.paymentRefCode ||
        paymentDetails?.upiId ||
        paymentDetails?.bankReference ||
        '',
      // paymentId: actionDrawer?.entityId || '',
    };

    // Add fields based on the required fields mapping
    requiredFields.forEach((field) => {
      //@ts-ignore
      payload[field.fieldKey] = paymentDetails[field.fieldKey];
    });

    if (isEdit) {
      //@ts-ignore
      payload.paymentId = actionDrawer?.entityId || '';
      //@ts-ignore
      payload.isConfirmed = true;
    }
    //@ts-ignore
    setPaymentId(payload.paymentId);

    console.log(
      'actionDrawer checking generated payload ',
      actionDrawer,
      payload
    );

    return payload;
  };

  const [paymentId, setPaymentId] = useState('');

  interface PaymentField {
    fieldName: string;
    fieldKey: keyof PaymentDetails;
  }

  const fieldPaymentModeMapping = useMemo(
    () => ({
      [PaymentModeEnum.CASH]: [
        { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
        { fieldName: 'Narration', fieldKey: 'narration' },
      ],
      [PaymentModeEnum.UPI]: [
        { fieldName: 'UPI ID', fieldKey: 'upiId' },
        { fieldName: 'UTR No', fieldKey: 'paymentRefCode' },
        // { fieldName: 'Reference Number', fieldKey: 'referenceTransactionNumber' },
        { fieldName: 'Narration', fieldKey: 'narration' },
      ],
      BNTR: [
        { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
        { fieldName: 'Bank Name', fieldKey: 'bankName' },
        { fieldName: 'Account Number', fieldKey: 'bankAccountNumber' },
        { fieldName: 'Narration', fieldKey: 'narration' },
      ],
      // [PaymentModeEnum.ONLINE]: [
      //   { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
      //   { fieldName: 'Bank Name', fieldKey: 'bankName' },
      //   { fieldName: 'Account Number', fieldKey: 'bankAccountNumber' },
      //   { fieldName: 'Narration', fieldKey: 'narration' },
      // ],
      // [PaymentModeEnum.WALLET]: [
      //   { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
      //   { fieldName: 'Bank Name', fieldKey: 'bankName' },
      //   { fieldName: 'Account Number', fieldKey: 'bankAccountNumber' },
      //   { fieldName: 'Narration', fieldKey: 'narration' },
      // ],
      // [PaymentModeEnum.NET_BANKING]: [
      //   { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
      //   { fieldName: 'Bank Name', fieldKey: 'bankName' },
      //   { fieldName: 'Account Number', fieldKey: 'bankAccountNumber' },
      //   { fieldName: 'Narration', fieldKey: 'narration' },
      // ],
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
      // CREDIT_NOTE: [
      //   { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
      //   { fieldName: 'Bank Name', fieldKey: 'bankName' },
      //   { fieldName: 'Account Number', fieldKey: 'bankAccountNumber' },
      //   { fieldName: 'Narration', fieldKey: 'narration' },
      // ],
    }),
    []
  );

  const isUploadDisabled = useMemo(() => {
    // Check basic required fields
    if (
      !paymentDetails?.paymentAmount ||
      !paymentDetails?.paymentDate ||
      !paymentDetails?.paymentMode
    ) {
      return true;
    }

    const currentPaymentMode =
      paymentDetails.paymentMode as keyof typeof fieldPaymentModeMapping;
    const requiredFields = fieldPaymentModeMapping[currentPaymentMode] || [];

    // Check mode-specific required fields
    return requiredFields.some((field) => {
      const fieldValue = paymentDetails[field.fieldKey];
      return !fieldValue || fieldValue.toString().trim() === '';
    });
  }, [paymentDetails, fieldPaymentModeMapping]);

  console.log(
    paymentDetails,
    fieldPaymentModeMapping,
    '==============================================>'
  );

  const onCloseModal = () => {
    dispatch(
      updateSelectedMessage({
        action: null,
        envelope: undefined,
        isLoading: false,
      })
    );
    dispatch(closeChatActionDrawer());
    setIsPaymentEdit(false);
  };

  useEffect(() => {
    if (actionDrawer?.type === ChatActionType.UPLOAD_PAYMENT) {
      setIsPaymentEdit(true);
    }
  }, [actionDrawer]);

  const onPaymentAction = async (type: 'confirm' | 'reject', text: string) => {
    console.log('actionDrawer checking generated payload 2 ', actionDrawer);
    const botMsgData: PaymentActionMessage = {
      type,
      intent: 'payment',
      conversation: { id: customerId || '' },
      channelId: currentChannel?.id || '',
      inviteId: currentChannel?.customerId || '',
      workspaceId,
      text,
      paymentId: actionDrawer?.entityId || paymentId,
    };
    const onSuccess = () => {
      pubnub.addMessageAction(
        {
          channel: channelId,
          messageTimetoken: timetoken as string,
          action: {
            type: `${type}Payment`,
            value: messageId || '',
          },
        },
        function (status, response) {
          console.log(status, response);
        }
      );
    };
    await publishBotMessage(sellerWorkspaceId, botMsgData, onSuccess);
    onCloseModal();
  };

  const isLoading = useMemo(() => {
    return response?.isLoading;
  }, [response]);

  const isPaymentIsGettingParsing =
    paymentParsedDataResponse?.isLoading ||
    paymentParsedDataResponse?.isFetching;

  const onUpload = async () => {
    setErrorInput('');
    const result = await getDocumentAsync({
      type: '*',
      multiple: false,
    });
    if (result) {
      const success = result.type === 'success';
      if (success && result?.output) {
        const files = result?.output;
        console.log('files: ', files);

        setUploadedFileDetails(result?.output[0]);
        let areFilesValid = true;

        setMediafile({
          fileSource: result?.output[0].uri,
          contentType: result?.output[0]?.file?.type ?? '',
        });

        files?.forEach((file) => {
          const fileSize = getFileSize(file.size);
          if (fileSize.size > 5 && fileSize.unit === 'mb') {
            setUploadError(Strings.FILE_SIZE_EXCEEDED_ERROR);
            areFilesValid = false;
          } else if (!checkIfValidFile(file?.file)) {
            setUploadError(Strings.INVALID_LIMITED_FORMATS_ERROR);
            areFilesValid = false;
          } else {
            setUploadError('');
          }
        });
        if (areFilesValid) {
          setUploadedFiles(files?.slice(0, 5));
        }
      }
    }
  };

  const savePaymentDetails = ({
    isEdit = false,
  }: { isEdit?: boolean } = {}) => {
    const isEditState = isEdit;
    createPaymentTransaction(createPaymentPayload(isEditState));
  };

  const handleRemoveFile = (index: number) => {
    const updatedFiles = [...uploadedFiles];
    updatedFiles.splice(index, 1);
    setUploadedFiles(updatedFiles);
  };

  const onError = () => {
    setIsFileLoading(false);
  };

  const onSuccess = (res: any) => {
    setIsFileLoading(false);
    const isInvalidResponse = !res || _.isEmpty(res) || _.isNull(res);
    if (!isInvalidResponse) {
      console.log('res', res);
    }
  };

  const parseImage = async () => {
    if (mediafile?.fileSource) {
      setIsFileLoading(true);
      const file = {
        fileSource: String(mediafile.fileSource),
        contentType: String(mediafile.contentType),
      };
      const activity = {
        type: 'upload',
        intent: 'payment',
        conversation: { id: uuidv4() },
        channelId: currentChannel?.id,
        inviteId: currentChannel?.customerId,
        workspaceId: workspaceId,
        sellerInviteId: currentChannel?.customerId,
        text: 'Payment',
        isParse: true,
      };

      await UploadFileToBotApi(workspaceId, file, activity, onSuccess, onError);
    }
  };

  useEffect(() => {
    // setUploadedFiles([]);
    setErrorInput('');
  }, [actionDrawer]);

  const cancelUpload = () => {
    setUploadedFiles([]);
    setErrorInput('');
  };

  const onClosePaymenteDrawer = () => {
    dispatch(closeChatActionDrawer());
    setPaymentDetails(paymentIntitalProps);
    setErrorInput('');
    setUploadedFiles([]);
  };

  useEffect(() => {
    if (createPaymentTransactionResponse?.isSuccess) {
      uploadPaymentImageAPI({
        workspaceId: sellerWorkspaceId || workspaceId,
        documentType: 'payment',
        entityId: createPaymentTransactionResponse?.data?.id,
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
                onClosePaymenteDrawer();
              });
            } catch (e) {
              console.log('error', e);
              onClosePaymenteDrawer();
            } finally {
              onClosePaymenteDrawer();
            }
          }
        });

      // onPaymentAction('confirm', 'Confirm Payment');
    }
    if (createPaymentTransactionResponse?.isError) {
      if ((createPaymentTransactionResponse?.error as any)?.message) {
        setToastMsg({
          msg:
            (createPaymentTransactionResponse?.error as any)?.message ||
            'Something went wrong!',
          title: 'Error',
          toast: true,
          toastType: ToastType.DANGER,
        });
      }
    }
  }, [createPaymentTransactionResponse]);

  useEffect(() => {
    if (!_.isEmpty(uploadedFiles) && uploadedFileDetails) {
      const formData = new FormData();
      const activity = {
        type: 'upload',
        intent: 'payment',
        conversation: { id: uuidv4() },
        channelId: currentChannel?.id,
        inviteId: currentChannel?.customerId,
        workspaceId: workspaceId,
        sellerInviteId: currentChannel?.customerId,
        text: 'Payment',
        isParse: true,
      };
      formData.append('activity', JSON.stringify(activity));
      formData.append('file', uploadedFileDetails?.file);
      fetchPaymentParsedData({
        sellerWorkspaceId: workspaceId,
        body: formData,
      });
    }
  }, [uploadedFiles]);

  const onChange = (key: string, val: any) => {
    setPaymentDetails((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };

  useEffect(() => {
    if (actionDrawer?.entityId) {
      fetch({
        paymentId: actionDrawer?.entityId,
        includeSettlement: true,
        workspaceId,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
      });
    }
  }, [actionDrawer?.entityId]);

  useEffect(() => {
    if (
      paymentParsedDataResponse?.data &&
      paymentParsedDataResponse?.isSuccess
    ) {
      console.log('response?.data', paymentParsedDataResponse?.data);
      console.log(
        'response?.data?.paymentMode',
        paymentParsedDataResponse?.data?.paymentMode
      );
      // Set base payment details
      setPaymentDetails({
        bankTransactionId: '',
        upiTransactionId: '',
        bankReference: paymentParsedDataResponse?.data?.bankReference || '',
        paymentAmount: paymentParsedDataResponse?.data?.amountPaid || 0,
        paymentMode: paymentParsedDataResponse?.data?.paymentMode || '',
        paymentDate: !_.isEmpty(paymentParsedDataResponse?.data?.paymentDate)
          ? dayjs(paymentParsedDataResponse?.data?.paymentDate, 'YYYY-MM-DD')
          : '',
        upiId: '',
      });

      // Get fields for the current payment mode
      const currentFields =
        fieldPaymentModeMapping[
          paymentParsedDataResponse?.data?.paymentMode as PaymentModeEnum
        ] || [];

      // Update payment details with mode-specific fields
      currentFields.forEach((field) => {
        console.log(
          'field',
          field,
          paymentParsedDataResponse?.data[field.fieldKey],
          paymentParsedDataResponse?.data,
          'you fkn work'
        );
        setPaymentDetails((prevState) => ({
          ...prevState,
          [field.fieldKey]:
            paymentParsedDataResponse?.data[field.fieldKey] || '',
        }));
      });
    }
  }, [paymentParsedDataResponse]);

  useEffect(() => {
    if (response?.data && response?.isSuccess) {
      // Set base payment details
      setPaymentDetails({
        bankTransactionId: '',
        upiTransactionId: '',
        bankReference: response?.data?.bankReference || '',
        paymentAmount: response?.data?.amountPaid || 0,
        paymentMode: response?.data?.paymentMode || '',
        paymentDate: !_.isEmpty(response?.data?.paymentDate)
          ? dayjs(response?.data?.paymentDate, 'YYYY-MM-DD')
          : '',
        upiId: '',
      });

      // Get fields for the current payment mode
      const currentFields =
        fieldPaymentModeMapping[
          response?.data?.paymentMode as PaymentModeEnum
        ] || [];

      // Update payment details with mode-specific fields
      currentFields.forEach((field) => {
        console.log(
          'field',
          field,
          response?.data[field.fieldKey],
          response?.data,
          'you fkn work'
        );
        setPaymentDetails((prevState) => ({
          ...prevState,
          [field.fieldKey]: response?.data[field.fieldKey] || '',
        }));
      });
    }
  }, [response]);

  return {
    theme,
    actionDrawer,
    workspaceId,
    isPaymentEdit,
    setIsPaymentEdit,
    paymentDetails,
    onChange,
    isPaymentIsGettingParsing,
    toastMsg,
    setToastMsg,
    isLoading,
    uploadError,
    errorInput,
    cancelUpload,
    handleRemoveFile,
    uploadedFiles,
    onUpload,
    onClosePaymenteDrawer,
    onPaymentAction,
    savePaymentDetails,
    isUploadDisabled,
    fieldPaymentModeMapping,
  };
};
