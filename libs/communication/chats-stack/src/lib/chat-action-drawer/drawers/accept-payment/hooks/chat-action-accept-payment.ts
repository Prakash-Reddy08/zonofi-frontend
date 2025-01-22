import { FileUploadOutput } from '@zonofi/common';
import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  getWorkspaceId,
  useAppSelector,
  useLazyGetIndividualPaymentsQuery,
  useLazyGetInvoiceParsedDataQuery,
} from '@zonofi/seller-rtk-store';
import {
  Strings,
  ThemeContext,
  ToastType,
  TostMsg,
  getDocumentAsync,
  getFileSize,
  UploadFileToBotApi
} from '@zonofi/shared';
import dayjs from 'dayjs';
import _ from 'lodash';
import { useContext, useState, useEffect, useMemo } from 'react';
import uuid from 'react-native-uuid';

export interface PaymentDetails {
  bankTransactionId: string;
  upiTransactionId: string;
  paymentAmount: number;
  paymentMode: string;
  paymentDate: any;
  upiId: string;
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
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const currentChannel = useAppSelector(getCurrentChannel);
  const [fileLoading, setIsFileLoading] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<FileUploadOutput[]>([]);
  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });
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
      multiple: true,
    });
    if (result) {
      const success = result.type === 'success';
      if (success && result?.output) {
        const files = result?.output;
        console.log('files: ', files);

        setUploadedFileDetails(result?.output[0].file);
        let areFilesValid = true;

        console.log('check47', result?.output[0])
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
    console.log('fileSource', mediafile?.fileSource)
    if (mediafile?.fileSource) {
      setIsFileLoading(true);
      const file = {
        fileSource: String(mediafile.fileSource),
        contentType: String(mediafile.contentType),
      };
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
    if (!_.isEmpty(uploadedFiles) && uploadedFileDetails) {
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
      formData.append('file', uploadedFileDetails);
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
    if (response?.data && response?.isSuccess) {
      setPaymentDetails({
        bankTransactionId: response?.data?.paymentRefCode,
        upiTransactionId: response?.data?.bankReference,
        paymentAmount: response?.data?.amountPaid,
        paymentMode: response?.data?.paymentMode,
        paymentDate: !_.isEmpty(response?.data?.paymentDate)
          ? dayjs(response?.data?.paymentDate, 'YYYY-MM-DD')
          : '',
        upiId: response?.data?.upiId ?? '',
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
  };
};
