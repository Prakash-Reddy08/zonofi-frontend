import {
  PaymentActionMessage,
  PaymentModeEnum,
  ToastType,
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useConfirmPaymentTransactionMutation,
  useCreatePaymentTransactionMutation,
  useLazyDeleteDocumentQuery,
  useLazyGetIndividualPaymentsQuery,
  useLazyGetInvoiceParsedDataQuery,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';
import { ReviewAcceptFormData, SelectedInvoices } from './interface';
import {
  useGetCurrentChannelData,
  usePublishMessage,
} from '@zonofi/chats-common';
import { FileUploadOutput, UploadToS3 } from '@zonofi/common';
import { Strings, getDocumentAsync, getFileSize } from '@zonofi/shared';
import { isEmpty } from 'lodash';
import uuid from 'react-native-uuid';
import axios from 'axios';
import dayjs from 'dayjs';

const formDataInitialState: ReviewAcceptFormData = {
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
  files: [],
  subStatus: '',
  paymentType: '',
  paymentMode: PaymentModeEnum.CASH,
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
};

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
  const user = useAppSelector(getUserData);
  const { id: userId, inviteId } = user || {};
  const { customerId, customerDetails } = useGetCurrentChannelData();
  const [viewMode, setViewMode] = useState(false);
  const [selectedInvoices, setSelectedInvoices] = useState<SelectedInvoices[]>(
    []
  );
  const [uploadedFileDetails, setUploadedFileDetails] = useState<
    FileUploadOutput[]
  >([]);
  const [selectedUploadedFileDetails, setSelectedUploadedFileDetails] =
    useState<File>(null);
  const [parsedFile, setParsedFile] = useState<File>(null);
  const [uploadError, setUploadError] = useState('');
  const [isPaymentProofOpen, setIsPaymentProofOpen] = useState<boolean>(false);
  const [files, setFiles] = useState<{ fileName: string; file: File }[]>([]);
  const [deletedFiles, setDeletedFiles] = useState<string[]>([]);
  const [formData, setFormData] =
    useState<ReviewAcceptFormData>(formDataInitialState);
  const [toastMsg, setToastMsg] = useState<{
    toast: boolean;
    title: string;
    msg: string;
    toastType: ToastType;
  }>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const [getPaymentDetailsAPI, getPaymentDetailsAPIResponse] =
    useLazyGetIndividualPaymentsQuery();
  const [confirmPaymentTransactionAPI, confirmPaymentTransactionAPIResponse] =
    useConfirmPaymentTransactionMutation();
  const [parseImageAPI, parseImageAPIResponse] =
    useLazyGetInvoiceParsedDataQuery();
  const [createPaymentTransaction, createPaymentTransactionResponse] =
    useCreatePaymentTransactionMutation();
  const [uploadPaymentImageAPI] = useUploadWorkspaceDocumentsMutation();
  const [deletePaymentImageReq] = useLazyDeleteDocumentQuery();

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

  const convertToUTC = (date: string): string => dayjs(date).format();

  const onUploadPayment = () => {
    let isCreationAllowed = true;
    fieldPaymentModeMapping[formData?.paymentMode as PaymentModeEnum]?.map(
      (item, index) => {
        if (
          item?.mandatory &&
          (formData?.[item?.fieldKey] === null ||
            formData?.[item?.fieldKey] === '')
        ) {
          isCreationAllowed = false;
          setToastMsg({
            toast: true,
            toastType: ToastType.ERROR,
            msg: 'Please fill the mandatory fields',
            title: 'Error',
          });
        }
      }
    );
    const dynamicFields = fieldPaymentModeMapping[
      formData?.paymentMode as PaymentModeEnum
    ]?.reduce((acc, item) => {
      acc[item.fieldKey] = formData?.[item.fieldKey];
      return acc;
    }, {} as Record<string, any>);

    const payloadObject = {
      sellerWorkspaceId: workspaceId,
      buyerWorkspaceId: customerDetails?.invitedWorkspaceId,
      inviteId: String(customerId),
      createdBy: userId,
      paymentDate: convertToUTC(formData?.paymentDate),
      amountPaid: Number(formData?.amountPaid),
      currencyCode: 'INR',
      paymentMode: formData?.paymentMode,
      paymentType: formData?.paymentType,
      doctype: 'PYMNT',
      invoices: selectedInvoices?.map((i) => {
        return {
          docNumber: i?.docNumber,
          referenceInvoiceNumber: i?.referenceInvoiceNumber,
          doctype: 'PYMNT',
        };
      }),
      ...dynamicFields,
    };
    if (isCreationAllowed) {
      createPaymentTransaction(
        payloadObject
        // {
        // sellerWorkspaceId: workspaceId,
        // buyerWorkspaceId: customerDetails?.invitedWorkspaceId,
        // inviteId: String(customerId),
        // createdBy: userId,
        // paymentDate: convertToUTC(formData?.paymentDate),
        // amountPaid: Number(formData?.amountPaid),
        // currencyCode: 'INR',
        // paymentMode: formData?.paymentMode,
        // paymentType: formData?.paymentType,
        // upiId: formData?.upiId,
        // doctype: 'PYMNT',
        // paymentRefCode: formData?.paymentRefCode,
        // narration: formData?.narration,
        // invoices: selectedInvoices?.map((i) => {
        //   return {
        //     docNumber: i?.docNumber,
        //     referenceInvoiceNumber: i?.referenceInvoiceNumber,
        //   };
        // }),
        // }
      );
    }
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
          setToastMsg({
            toast: true,
            toastType: ToastType.ERROR,
            msg: 'Please fill the mandatory fields',
            title: 'Error',
          });
        }
      }
    );
    const dynamicFields = fieldPaymentModeMapping[
      formData?.paymentMode as PaymentModeEnum
    ]?.reduce((acc, item) => {
      acc[item.fieldKey] = formData?.[item.fieldKey];
      return acc;
    }, {} as Record<string, any>);

    const payloadObject = {
      sellerWorkspaceId: workspaceId,
      buyerWorkspaceId: customerDetails?.invitedWorkspaceId,
      inviteId: String(customerId),
      createdBy: userId,
      paymentDate: convertToUTC(formData?.paymentDate),
      amountPaid: Number(formData?.amountPaid),
      currencyCode: 'INR',
      paymentMode: formData?.paymentMode,
      paymentType: formData?.paymentType,
      doctype: 'PYMNT',
      invoices: selectedInvoices?.map((i) => {
        return {
          docNumber: i?.docNumber,
          referenceInvoiceNumber: i?.referenceInvoiceNumber,
          doctype: 'PYMNT',
        };
      }),
      ...dynamicFields,
    };
    if (isConfirmAllowed) {
      confirmPaymentTransactionAPI(
        payloadObject
        //   {
        //   sellerWorkspaceId: formData?.sellerWorkspaceId,
        //   buyerWorkspaceId: formData?.buyerWorkspaceId,
        //   inviteId: formData?.inviteId,
        //   createdBy: formData?.createdBy,
        //   paymentDate: formData?.paymentDate,
        //   amountPaid: Number(formData?.amountPaid),
        //   currencyCode: formData?.currencyCode,
        //   paymentMode: formData?.paymentMode,
        //   upiId: formData?.upiId,
        //   paymentType: formData?.paymentType,
        //   doctype: formData?.doctype,
        //   paymentRefCode: formData?.paymentRefCode,
        //   narration: formData?.narration,
        //   invoices: selectedInvoices?.map((i) => {
        //     return {
        //       docNumber: i?.docNumber,
        //       referenceInvoiceNumber: i?.referenceInvoiceNumber,
        //     };
        //   }),
        // }
      );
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
    setIsPaymentProofOpen(true);
  };

  const onPaymentProofClose = () => {
    setIsPaymentProofOpen(false);
    setSelectedUploadedFileDetails(null);
  };

  const deleteFile = (file: File) => {
    if (file === parsedFile) {
      setFormData(formDataInitialState);
      setFormData((prevState) => {
        return {
          ...prevState,
          paymentMode: PaymentModeEnum.CASH,
        };
      });
    }
    const newUploadedFileDetails = uploadedFileDetails.filter(
      (item) => item?.file !== file
    );
    const deletedFile = files.find((item) => item?.file === file);
    if (deletedFile)
      setDeletedFiles((prev) => [
        ...prev,
        deletedFile?.fileName?.substring(
          0,
          deletedFile?.fileName?.indexOf('/')
        ),
      ]);
    const newFiles = files.filter((item) => item?.file !== file);
    if (file === selectedUploadedFileDetails) {
      setSelectedUploadedFileDetails(newUploadedFileDetails[0]?.file);
    }
    setUploadedFileDetails(newUploadedFileDetails);
    setFiles(newFiles);
  };

  const fieldPaymentModeMapping = useMemo(
    () => ({
      [PaymentModeEnum.CASH]: [
        {
          fieldName: 'Doc Number',
          fieldKey: 'paymentRefCode',
          mandatory: true,
        },
        // { fieldName: 'Reference Number', fieldKey: 'bankReference' },
        { fieldName: 'Narration', fieldKey: 'narration', mandatory: false },
      ],
      [PaymentModeEnum.UPI]: [
        {
          fieldName: 'Doc Number',
          fieldKey: 'paymentRefCode',
          mandatory: true,
        },
        { fieldName: 'UPI ID', fieldKey: 'upiId', mandatory: false },
        { fieldName: 'UTR No', fieldKey: 'bankReference', mandatory: true },
        // { fieldName: 'Reference Number', fieldKey: 'referenceTransactionNumber' },
        { fieldName: 'Narration', fieldKey: 'narration', mandatory: false },
      ],
      BNTR: [
        {
          fieldName: 'Doc Number',
          fieldKey: 'paymentRefCode',
          mandatory: true,
        },
        // { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
        { fieldName: 'UTR No', fieldKey: 'bankReference', mandatory: false },
        { fieldName: 'Bank Name', fieldKey: 'bankName', mandatory: true },
        {
          fieldName: 'Account Number',
          fieldKey: 'bankAccountNumber',
          mandatory: true,
        },
        { fieldName: 'Narration', fieldKey: 'narration', mandatory: false },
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
        {
          fieldName: 'Doc Number',
          fieldKey: 'paymentRefCode',
          mandatory: true,
        },
        {
          fieldName: 'Credit/Debit Card Number',
          fieldKey: 'cardNumber',
          mandatory: true,
        },
        // { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
        // { fieldName: 'Bank Name', fieldKey: 'bankName' },
        // { fieldName: 'Account Number', fieldKey: 'bankAccountNumber' },
        { fieldName: 'Card Type', fieldKey: 'cardType', mandatory: false },
        {
          fieldName: 'Provider',
          fieldKey: 'paymentProvider',
          mandatory: false,
        },
        { fieldName: 'Narration', fieldKey: 'narration', mandatory: false },
      ],
      CHQ: [
        {
          fieldName: 'Doc Number',
          fieldKey: 'paymentRefCode',
          mandatory: true,
        },
        {
          fieldName: 'Cheque Number',
          fieldKey: 'instrumentNumber',
          mandatory: true,
        },
        // { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
        { fieldName: 'Bank Name', fieldKey: 'bankName', mandatory: true },
        {
          fieldName: 'Account Number',
          fieldKey: 'bankAccountNumber',
          mandatory: false,
        },
        { fieldName: 'Narration', fieldKey: 'narration', mandatory: false },
      ],
      DD: [
        {
          fieldName: 'Doc Number',
          fieldKey: 'paymentRefCode',
          mandatory: true,
        },
        // { fieldName: 'Reference Number', fieldKey: 'paymentRefCode' },
        {
          fieldName: 'Demand Draft Number',
          fieldKey: 'instrumentNumber',
          mandatory: true,
        },
        { fieldName: 'Bank Name', fieldKey: 'bankName', mandatory: true },
        {
          fieldName: 'Account Number',
          fieldKey: 'bankAccountNumber',
          mandatory: true,
        },
        { fieldName: 'Narration', fieldKey: 'narration', mandatory: false },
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

  async function urlToFile(url: string) {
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
        const file = result?.output[0];
        setUploadedFileDetails((prev) => [...prev, file]);
        setParsedFile(file?.file);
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

  const parseFile = (file: File) => {
    if (file) {
      setFormData((prevState) => {
        return {
          ...prevState,
          url: URL.createObjectURL(file),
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
      formData.append('file', file);
      parseImageAPI({
        sellerWorkspaceId: workspaceId,
        body: formData,
      });
    }
    setParsedFile(file);
  };

  const parseImage = async () => {
    if (!parsedFile && formData.url) {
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
    } else if (parsedFile) {
      setFormData((prevState) => {
        return {
          ...prevState,
          url: URL.createObjectURL(parsedFile),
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
      formData.append('file', parsedFile);
      parseImageAPI({
        sellerWorkspaceId: workspaceId,
        body: formData,
      });
    }
  };

  const isCreate = useMemo(
    () => !(paymentId || entityId),
    [paymentId, entityId]
  );

  useEffect(() => {
    if ((open || isOpen) && !isCreate) {
      getPaymentDetailsAPI({
        paymentId: entityId || paymentId || '',
        includeSettlement: true,
        workspaceId: selectedPrincipal.customerId,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
      });
    }
  }, [open, paymentId, entityId, isOpen, isCreate]);

  useEffect(() => {
    if (getPaymentDetailsAPIResponse?.isSuccess) {
      setFormData((prevState) => {
        return {
          ...prevState,
          ...getPaymentDetailsAPIResponse?.data,
        };
      });
      let temp: SelectedInvoices[] = [];
      if (getPaymentDetailsAPIResponse?.data?.paymentInvoiceMap) {
        //@ts-ignore
        temp = getPaymentDetailsAPIResponse?.data?.paymentInvoiceMap?.map(
          (i) => {
            return {
              ...i,
              ...i?.invoice,
              outstandingAmount: 0,
              remainingAmount: 0,
              adjustedAmount: 0,
            };
          }
        );
      }
      console.log('temp: ', temp);
      setSelectedInvoices([...temp]);
      // if (
      //   getPaymentDetailsAPIResponse?.data?.status?.includes(
      //     PaymentStatusCode.SENT
      //   )
      // ) {
      //   setViewMode(false);
      // }
      const files = getPaymentDetailsAPIResponse?.data?.files;
      const fetchFiles = async () => {
        if (!files?.length) return;

        const filePromises = files.map(
          async (item): Promise<{ fileName: string; file: File }> => {
            const file = await urlToFile(item.url); // Convert URL to File
            return {
              fileName: item.fileName,
              file: file,
            };
          }
        );
        const resolvedFiles = await Promise.all(filePromises);
        setFiles(resolvedFiles);
      };

      fetchFiles();
    }
  }, [getPaymentDetailsAPIResponse]);

  useEffect(() => {
    if (confirmPaymentTransactionAPIResponse?.isSuccess) {
      if (deletedFiles) {
        deletedFiles.map((item) =>
          deletePaymentImageReq({
            workspaceId: workspaceId,
            documentType: 'payment',
            entityId: formData?.id,
            subType: 'transactions',
            sequenceNo: item,
          }).unwrap()
        );
      }
      if (uploadedFileDetails) {
        uploadedFileDetails.map((item) =>
          uploadPaymentImageAPI({
            workspaceId: formData?.sellerWorkspaceId || workspaceId,
            documentType: 'payment',
            entityId: formData?.id,
            mimeType: item?.file?.type,
            subType: 'transactions',
          })
            .unwrap()
            ?.then((response) => {
              if (response?.presignedUrl) {
                const presignedUrl = response.presignedUrl;
                try {
                  UploadToS3(presignedUrl, {
                    uri: uploadedFileDetails[0]?.uri?.toString() || '',
                    type: uploadedFileDetails[0]?.file?.type || '',
                  })?.then(() => {
                    // onCloseDrawer();
                  });
                } catch (e) {
                  console.log('error', e);
                  // onCloseDrawer();
                } finally {
                  // onCloseDrawer();
                }
              }
            })
        );
      }
      onCloseDrawer();
    } else if (confirmPaymentTransactionAPIResponse?.isError) {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: (confirmPaymentTransactionAPIResponse?.error as any)?.data
          ?.message,
        title: 'Error',
      });
    }
  }, [confirmPaymentTransactionAPIResponse]);

  useEffect(() => {
    if (createPaymentTransactionResponse?.isSuccess) {
      if (uploadedFileDetails) {
        uploadedFileDetails?.map((item, index) => {
          uploadPaymentImageAPI({
            workspaceId: workspaceId,
            documentType: 'payment',
            entityId: createPaymentTransactionResponse?.data?.id,
            sequenceNo: String(index),
            mimeType: item?.file?.type,
            subType: 'transactions',
          })
            .unwrap()
            ?.then((response) => {
              if (response?.presignedUrl) {
                const presignedUrl = response.presignedUrl;
                try {
                  UploadToS3(presignedUrl, {
                    uri: item?.uri?.toString() || '',
                    type: item?.file?.type || '',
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
        });
      }
      onCloseDrawer();
    } else if (createPaymentTransactionResponse?.isError) {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: (createPaymentTransactionResponse?.error as any)?.data?.message,
        title: 'Error',
      });
    }
  }, [createPaymentTransactionResponse]);

  useEffect(() => {
    if (isCreate) parseImage();
  }, [parsedFile]);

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
    isConfirming:
      confirmPaymentTransactionAPIResponse?.isLoading ||
      createPaymentTransactionResponse?.isLoading,
    getPaymentDetailsAPIResponse,
    fieldPaymentModeMapping,
    onUpload,
    uploadError,
    isImageParsing: parseImageAPIResponse?.isFetching,
    isCreate,
    uploadedFileDetails,
    parseFile,
    selectedUploadedFileDetails,
    setSelectedUploadedFileDetails,
    onPaymentProofClose,
    deleteFile,
    onUploadPayment,
    parsedFile,
    files,
    toastMsg,
    setToastMsg,
  };
};
