import React, { useContext, useEffect, useMemo, useState } from 'react';
import { DispatchNoteState } from '../create-dispatch-note/create-dispatch-note';
import { dispatchNoteInitialState } from '../create-dispatch-note/create-dispatch-note';
import getString from '../create-dispatch-note/components/getString';
import {
  Strings,
  ThemeContext,
  ToastType,
  TostMsg,
  colors,
  getDocumentAsync,
  getFileSize,
  parseDate,
  Tooltip,
} from '@zonofi/shared';
import {
  ItemList,
  LineData,
  closeChatActionDrawer,
  ErrorVariants,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useCreateInvoiceMutation,
  useGetOrderDetailsMutation,
  useUploadWorkspaceDocumentsMutation,
  useLazyGetInvoiceParsedDataQuery,
  getSelectedPrincipalAccount,
  openZoeyDrawer,
  getSelectedCustomerDetails,
  updateSelectedCustomerDetails,
} from '@zonofi/seller-rtk-store';
import { Drawer, Skeleton } from '@mui/material';
import { ChatActionCardSkeleton } from '../../cards';
import {
  ChatActionCreateInvoiceForm,
  threadUploadInvoiceintitalProps,
} from './chat-action-create-invoice-form';
import { ChatActionCreateInvoiceEdit } from './chat-action-create-invoice-edit';
import { COMMS_SVGS } from '../../../assets';
import './chat-action-create-invoice-drawer.scss';
import _, { isUndefined } from 'lodash';
import {
  UploadToS3,
  FileUploadOutput,
  ChatActionType,
  toMajorCurrency,
} from '@zonofi/common';
import { v4 as uuidv4 } from 'uuid';
import { Toast } from '@zonofi/seller-design-system';
import { Avatar } from '@zonofi/chats-web';
import moment from 'moment';
import { ZoAvatar } from '@zonofi/zo-components';

interface OrderNumbers {
  refOrderNumber: string;
  orderId: number;
  orderValue: string;
  orderDate: string;
}

interface InvoiceLine extends LineData {
  editedQty?: number;
  editedAmt?: number;
}

const ALLOWED_FILE_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];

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

export const ChatActionCreateInvoiceDrawer: React.FC = () => {
  const theme = useContext(ThemeContext).theme;
  const { channelName, customerName, id, emojiId } =
    useAppSelector(getCurrentChannel) || {};
  const [activeSelectOption, setActiveSelectionOption] = useState('invoice');

  const [view, setView] = useState<'default' | 'editLines'>('default');
  const [errorInput, setErrorInput] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [listOptions, setListOptions] = useState<InvoiceLine[]>([]);
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [dispatchNoteData, setDispatchNoteData] =
    React.useState<DispatchNoteState>(dispatchNoteInitialState);

  const [invoiceDetails, setInvoiceDetails] = useState<{
    orderNumbers: OrderNumbers[];
    invoiceNumber: string;
    invoiceAmount: string;
    invoiceDate: any;
    dueDate: any;
    disableAmount: boolean;
    note: string;
    SenderPhoneNumber: string;
    ShipToPhoneNumber: string;
    SenderGstin: string;
    buyersOrderNo: string;
    deliveryNote: string;
    deliveryNoteDate: string;
    destination: string;
    dispatchDocNo: string;
    dispatchedThrough: string;
    eWayBillNumber: string;
    irn: string;
    motorVehicleNo: string;
    otherReferences: string;
    paymentStatus: string;
    termsOfDelivery: string;
    totalAmount: string;
  }>(threadUploadInvoiceintitalProps);

  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetchInvoiceParsedData, invoiceParsedDataResponse] =
    useLazyGetInvoiceParsedDataQuery();

  const [createInvoice, createInvoiceResponse] = useCreateInvoiceMutation();
  const [fetchOrderDetails, fetchOrderDetailsResponse] =
    useGetOrderDetailsMutation();
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();
  const currentChannel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });

  const [uploadedFiles, setUploadedFiles] = useState<FileUploadOutput[]>([]);

  const senderName = useMemo(() => {
    return selectedCustomer?.name || customerName || channelName || '';
  }, [channelName, customerName, selectedCustomer]);

  const goToZoeyChat = () => {
    dispatch(closeChatActionDrawer());
    dispatch(openZoeyDrawer());
  };

  useEffect(() => {
    setUploadedFiles([]);
    setErrorInput('');

    setInvoiceDetails({
      ...invoiceDetails,
      orderNumbers: [],
      invoiceNumber: '',
      invoiceAmount: '',
      invoiceDate: new Date()?.toISOString(),
      dueDate: '',
      disableAmount: false,
      note: '',
    });
  }, [actionDrawer]);

  const onEditLines = () => {
    setView('editLines');
    if (actionDrawer?.type === ChatActionType.CREATE_INVOICE_ACTION) {
      fetchOrderDetails({
        orderId: Number(
          invoiceDetails?.orderNumbers?.[0]?.orderId || undefined
        ),
        workspaceId: workspaceId,
        dispatchFilters: false,
        body: {
          includeInvoice: true,
          includeTax: true,
          includeCustomer: true,
          includePromotions: true,
          customerId: actionDrawer?.customerId,
        },
      });
    }
  };

  useEffect(() => {
    if (!_.isEmpty(uploadedFiles)) {
      const formData = new FormData();
      const activity = {
        type: 'upload',
        intent: 'invoice',
        conversation: { id: uuidv4() },
        channelId: currentChannel?.id,
        inviteId: currentChannel?.customerId,
        workspaceId: workspaceId,
        text: 'Upload Invoice',
      };
      formData.append('activity', JSON.stringify(activity));
      formData.append('file', uploadedFileDetails);
      fetchInvoiceParsedData({
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        body: formData,
      });
    }
  }, [uploadedFiles]);

  useEffect(() => {
    if (
      invoiceParsedDataResponse?.isSuccess &&
      invoiceParsedDataResponse?.data
    ) {
      const parsedInvoiceDate =
        invoiceParsedDataResponse?.data?.invoiceDate ?? new Date()?.toString();

      const invoiceDate = parseDate(parsedInvoiceDate)
        ? //@ts-ignore
          parseDate(parsedInvoiceDate).toISOString()
        : '';

      const parsedDueDate: string =
        invoiceParsedDataResponse?.data?.dueDate ?? parsedInvoiceDate;
      const dueDate = parseDate(parsedDueDate)
        ? //@ts-ignore
          parseDate(parsedDueDate).toISOString()
        : '';
      const amount = invoiceParsedDataResponse?.data?.invoiceAmount
        ? invoiceParsedDataResponse?.data?.invoiceAmount?.replace(/[, ]/g, '')
        : '';

      setInvoiceDetails({
        ...invoiceDetails,
        invoiceNumber: !_.isUndefined(
          invoiceParsedDataResponse?.data?.invoiceNumber
        )
          ? invoiceParsedDataResponse?.data?.invoiceNumber
          : '',
        invoiceAmount: amount,
        invoiceDate: invoiceDate ?? '-',
        dueDate: dueDate ?? '-',
        note: !_.isUndefined(invoiceParsedDataResponse?.data?.note)
          ? invoiceParsedDataResponse?.data?.note
          : '',
      });
      setDispatchNoteData({
        ...dispatchNoteData,
        awbLrDocketNumber: !_.isUndefined(
          invoiceParsedDataResponse?.data?.dispatchDocNo
        )
          ? invoiceParsedDataResponse?.data?.dispatchDocNo
          : '',
        dispatchDate: !_.isUndefined(
          invoiceParsedDataResponse?.data?.deliveryNoteDate
        )
          ? invoiceParsedDataResponse?.data?.deliveryNoteDate
          : '',
        totalBox: '',
        totalWeight: '',
        transporterName: '',
        vehicleNumber: !_.isUndefined(
          invoiceParsedDataResponse?.data?.motorVehicleNo
        )
          ? invoiceParsedDataResponse?.data?.motorVehicleNo
          : '',
        driverName: '',
        driverPhoneNumber: '',
        city: '',
        pincode: !_.isUndefined(invoiceParsedDataResponse?.data?.Pincode)
          ? invoiceParsedDataResponse?.data?.Pincode
          : '',
        fullAddress: !_.isUndefined(
          invoiceParsedDataResponse?.data?.destination
        )
          ? invoiceParsedDataResponse?.data?.destination
          : '',
        customerMaster: false,
        deliveryTerms: !_.isUndefined(
          invoiceParsedDataResponse?.data?.termsOfDelivery
        )
          ? invoiceParsedDataResponse?.data?.termsOfDelivery
          : '',
      });
    }
    if (
      invoiceParsedDataResponse?.data?.deliveryNoteDate ||
      invoiceParsedDataResponse?.data?.dispatchDocNo
    ) {
      setDispatchNoteData((prevDispatchNoteData) => ({
        ...prevDispatchNoteData,
        isDispatchSelected: true,
      }));
    } else {
      setDispatchNoteData((prevDispatchNoteData) => ({
        ...prevDispatchNoteData,
        isDispatchSelected: false,
      }));
    }
  }, [invoiceParsedDataResponse]);

  const cancelUpload = () => {
    setUploadedFiles([]);
    setDispatchNoteData(dispatchNoteInitialState);
    setErrorInput('');
    setInvoiceDetails({
      ...invoiceDetails,
      invoiceNumber: '',
      invoiceAmount: '',
      invoiceDate: new Date()?.toISOString(),
      dueDate: '',
      disableAmount: false,
      note: '',
    });
  };

  const onUpload = async () => {
    setDispatchNoteData(dispatchNoteInitialState);
    setInvoiceDetails({
      ...invoiceDetails,
      invoiceNumber: '',
      invoiceAmount: '',
      invoiceDate: new Date()?.toISOString(),
      dueDate: '',
      disableAmount: false,
      note: '',
    });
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

  const onChangeInvoiceQty = (orderId: number, newQty: number) => {
    setListOptions(() => {
      return listOptions?.map((orderLine) => {
        if (orderLine?.id === orderId) {
          let editedAmt = newQty * Number(orderLine?.unitPriceWithTax);
          const discountedPrice = Number(orderLine?.discountedUnitPrice);
          if (Number(orderLine?.unitPrice) !== discountedPrice) {
            editedAmt = newQty * discountedPrice;
          }
          return {
            ...orderLine,
            editedQty: newQty,
            editedAmt: editedAmt,
          };
        }
        return orderLine;
      });
    });
    setInvoiceDetails({
      ...invoiceDetails,
      disableAmount: true,
    });
  };

  const onClosePriceDrawer = () => {
    dispatch(closeChatActionDrawer());
    dispatch(updateSelectedCustomerDetails({ id: '', name: '' }));
    setInvoiceDetails({
      ...invoiceDetails,
      orderNumbers: [],
      invoiceNumber: '',
      invoiceAmount: '',
      invoiceDate: '',
      dueDate: '',
      disableAmount: false,
      note: '',
    });
    setDispatchNoteData(dispatchNoteData);
    setErrorInput('');
    setUploadedFiles([]);
  };

  const onChange = (val: string | any[], name: string) => {
    setErrorInput('');
    setInvoiceDetails((prevState) => {
      return { ...prevState, [name]: val };
    });
  };

  const validateForm = () => {
    let isValid = true;
    for (let i = 0; i < Object.keys(invoiceDetails)?.length; i++) {
      const key = Object.keys(invoiceDetails)[i];
      // ['invoiceNumber','invoiceAmount','invoiceDate', 'orderNumbers']
      const ignoreKeys =
        actionDrawer?.type === ChatActionType.CREATE_INVOICE
          ? ['invoiceNumber', 'invoiceAmount', 'invoiceDate', 'orderNumbers']
          : ['invoiceNumber', 'invoiceAmount', 'invoiceDate'];

      if (
        ignoreKeys?.includes(key) &&
        (invoiceDetails[key]?.length === 0 ||
          invoiceDetails[key] === null ||
          invoiceDetails[key] === '0')
      ) {
        isValid = false;
        setErrorInput(key);
        console.log(key, 'returnr the IgonreLeyws');
        break;
      }
    }
    if (dispatchNoteData?.isDispatchSelected) {
      const invoiceDispatchDetails = ['awbLrDocketNumber', 'dispatchDate'];

      for (let eachKey of invoiceDispatchDetails) {
        if (
          dispatchNoteData[eachKey]?.length === 0 ||
          dispatchNoteData[eachKey] === null ||
          dispatchNoteData[eachKey] === '0'
        ) {
          isValid = false;
          setErrorInput(eachKey);
          break;
        }
      }
    }

    if (isValid && uploadedFiles?.length === 0) {
      isValid = false;
      setErrorInput('uploadInvoice');
    }
    return isValid;
  };

  const uploadFilesToS3 = async (invoiceId: string) => {
    let errorOccured = false;
    let presignedUrls: string[] = [];
    const uploadPromises = uploadedFiles.map(async (item, index) => {
      const response = await uploadDocument({
        workspaceId: workspaceId,
        documentType: 'invoice',
        entityId: invoiceId,
        mimeType: item?.file?.type,
        subType: 'official',
        // sequenceNo: (index + 1).toString(),
      }).unwrap();

      if (response?.presignedUrl) {
        const presignedUrl = response.presignedUrl;
        presignedUrls.push(presignedUrl);

        try {
          await UploadToS3(presignedUrl, {
            uri: item.uri?.toString(),
            type: item.file?.type,
          });
        } catch (e) {
          console.log('error', e);
          errorOccured = true;
        }
      }
    });

    await Promise.all(uploadPromises);

    if (presignedUrls?.length !== 0) {
      if (invoiceDetails?.disableAmount) {
        const itemList: ItemList[] = [];
        listOptions?.forEach((line) => {
          if (!isUndefined(line?.editedQty) && line?.editedQty !== 0) {
            itemList?.push({
              sku: line?.productVariant?.sku,
              Qty: line?.editedQty,
              UnitPrice: toMajorCurrency(Number(line?.unitPrice)),
              lineTotal: toMajorCurrency(Number(line?.editedAmt)),
              lineTotalWithTax: toMajorCurrency(Number(line?.editedAmt)),
              lineDiscount: 0,
              ptrDiscAmt: toMajorCurrency(Number(line?.discountedUnitPrice)),
              productTitle: line?.productVariant?.translations?.[0]?.name,
              MRP: toMajorCurrency(Number(line?.unitPrice)),
              PTR: toMajorCurrency(Number(line?.unitPrice)),
              freeQuantity: 0,
            });
          }
        });
        if (
          dispatchNoteData?.awbLrDocketNumber &&
          dispatchNoteData?.dispatchDate &&
          dispatchNoteData?.isDispatchSelected
        ) {
          createInvoice({
            workspaceId: workspaceId,
            docs: presignedUrls?.join(','),
            invoiceAmount: Number(invoiceDetails?.invoiceAmount),
            invoiceDate: invoiceDetails?.invoiceDate,
            dueDate: invoiceDetails?.dueDate,
            docNumber: invoiceDetails?.invoiceNumber,
            inviteId: actionDrawer?.customerId,
            description: invoiceDetails?.note,
            channelId: currentChannel?.id,
            orderIds: [fetchOrderDetailsResponse?.data?.id],
            itemList: itemList,
            isVersionTwo: true,
            dispatchDetails: {
              dispatchDocNumber: dispatchNoteData?.awbLrDocketNumber,
              dispatchDate: dispatchNoteData?.dispatchDate
                ? moment(new Date(dispatchNoteData?.dispatchDate))?.format(
                    'YYYY-MM-DD'
                  )
                : '',
              type: activeSelectOption,
              numOfBoxes: dispatchNoteData?.totalBox,
              totalWeightINKg: dispatchNoteData?.totalWeight,
              transporterName: dispatchNoteData?.transporterName,
              vehicleNumber: dispatchNoteData?.vehicleNumber,
              driverName: dispatchNoteData?.driverName,
              driverPhone: dispatchNoteData?.driverPhoneNumber,
              destinationCity: dispatchNoteData?.city,
              destinationZipCode: dispatchNoteData?.pincode,
              destinationAddress: dispatchNoteData?.fullAddress,
              termsOfDelivery: dispatchNoteData?.deliveryTerms,
              deliveryDate: '',
            },
            docType: 'INV',
          });
        } else {
          createInvoice({
            workspaceId: workspaceId,
            docs: presignedUrls?.join(','),
            invoiceAmount: Number(
              invoiceDetails?.invoiceAmount?.replace(/[, ]/g, '')
            ),
            channelId: currentChannel?.id,
            invoiceDate: invoiceDetails?.invoiceDate,
            dueDate: invoiceDetails?.dueDate,
            docNumber: invoiceDetails?.invoiceNumber,
            inviteId: actionDrawer?.customerId,
            description: invoiceDetails?.note,
            orderIds: [fetchOrderDetailsResponse?.data?.id],
            itemList: itemList,
            isVersionTwo: true,
            docType: 'INV',
          });
        }
      } else {
        if (
          dispatchNoteData?.awbLrDocketNumber &&
          dispatchNoteData?.dispatchDate &&
          dispatchNoteData?.isDispatchSelected
        ) {
          createInvoice({
            workspaceId: workspaceId,
            docs: presignedUrls?.join(','),
            invoiceAmount: Number(
              invoiceDetails?.invoiceAmount?.replace(/[, ]/g, '')
            ),
            channelId: currentChannel?.id,
            invoiceDate: invoiceDetails?.invoiceDate,
            dueDate: invoiceDetails?.dueDate,
            docNumber: invoiceDetails?.invoiceNumber,
            inviteId: actionDrawer?.customerId,
            description: invoiceDetails?.note,
            orderIds: [
              ...(invoiceDetails?.orderNumbers?.map((order) => {
                return order?.orderId;
              }) || []),
            ],
            dispatchDetails: {
              dispatchDocNumber: dispatchNoteData?.awbLrDocketNumber,
              dispatchDate: dispatchNoteData?.dispatchDate
                ? moment(new Date(dispatchNoteData?.dispatchDate))?.format(
                    'YYYY-MM-DD'
                  )
                : '',
              type: activeSelectOption,
              numOfBoxes: dispatchNoteData?.totalBox,
              totalWeightINKg: dispatchNoteData?.totalWeight,
              transporterName: dispatchNoteData?.transporterName,
              vehicleNumber: dispatchNoteData?.vehicleNumber,
              driverName: dispatchNoteData?.driverName,
              driverPhone: dispatchNoteData?.driverPhoneNumber,
              destinationCity: dispatchNoteData?.city,
              destinationZipCode: dispatchNoteData?.pincode,
              destinationAddress: dispatchNoteData?.fullAddress,
              termsOfDelivery: dispatchNoteData?.deliveryTerms,
              deliveryDate: '',
            },
            docType: 'INV',
          });
        } else {
          createInvoice({
            workspaceId: workspaceId,
            docs: presignedUrls?.join(','),
            invoiceAmount: Number(
              invoiceDetails?.invoiceAmount?.replace(/[, ]/g, '')
            ),
            channelId: currentChannel?.id,
            invoiceDate: invoiceDetails?.invoiceDate,
            dueDate: invoiceDetails?.dueDate,
            docNumber: invoiceDetails?.invoiceNumber,
            inviteId: actionDrawer?.customerId,
            description: invoiceDetails?.note,
            orderIds: [
              ...(invoiceDetails?.orderNumbers?.map((order) => {
                return order?.orderId;
              }) || []),
            ],
            docType: 'INV',
          });
        }
      }
    }
    if (errorOccured) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Failed to upload file(s)',
          responseStatus: 'Warning',
          type: ErrorVariants.WARNING,
        })
      );
    }
    dispatch(closeChatActionDrawer());
  };

  const onCreateInvoiceBtnClick = async () => {
    console.log('crrrrrr');
    const isValid = validateForm();
    console.log(isValid, 'retutn is Valid');
    if (!isValid) {
      setView('default');
      return;
    }
    if (invoiceDetails?.disableAmount) {
      const itemList: ItemList[] = [];
      listOptions?.forEach((line) => {
        if (!isUndefined(line?.editedQty) && line?.editedQty !== 0) {
          itemList?.push({
            sku: line?.productVariant?.sku,
            Qty: line?.editedQty,
            UnitPrice: toMajorCurrency(Number(line?.unitPrice)),
            lineTotal: toMajorCurrency(Number(line?.editedAmt)),
            lineTotalWithTax: toMajorCurrency(Number(line?.editedAmt)),
            lineDiscount: 0,
            ptrDiscAmt: toMajorCurrency(Number(line?.discountedUnitPrice)),
            productTitle: line?.productVariant?.translations?.[0]?.name,
            MRP: toMajorCurrency(Number(line?.unitPrice)),
            PTR: toMajorCurrency(Number(line?.unitPrice)),
            freeQuantity: 0,
          });
        }
      });
      createInvoice({
        workspaceId: workspaceId,
        invoiceAmount: Number(
          invoiceDetails?.invoiceAmount?.replace(/[, ]/g, '')
        ),
        channelId: currentChannel?.id,
        invoiceDate: invoiceDetails?.invoiceDate,
        dueDate: invoiceDetails?.dueDate,
        docNumber: invoiceDetails?.invoiceNumber,
        inviteId: actionDrawer?.customerId,
        description: invoiceDetails?.note,
        orderIds: [fetchOrderDetailsResponse?.data?.id],
        itemList: itemList,
        isVersionTwo: true,
        dontPublishEvent: true,
        docs: '',
        docType: 'INV',
      });
    } else {
      createInvoice({
        workspaceId: workspaceId,
        invoiceAmount: Number(
          invoiceDetails?.invoiceAmount?.replace(/[, ]/g, '')
        ),
        channelId: currentChannel?.id,
        invoiceDate: invoiceDetails?.invoiceDate,
        dueDate: invoiceDetails?.dueDate,
        docNumber: invoiceDetails?.invoiceNumber,
        inviteId: actionDrawer?.customerId,
        description: invoiceDetails?.note,
        orderIds: [
          ...(invoiceDetails?.orderNumbers?.map((order) => {
            return order?.orderId;
          }) || []),
        ],
        dontPublishEvent: true,
        docs: '',
        docType: 'INV',
      });
    }
  };

  const isLoading = useMemo(() => {
    return createInvoiceResponse?.isLoading;
  }, [createInvoiceResponse]);

  useEffect(() => {
    if (
      actionDrawer?.entityId &&
      actionDrawer?.customerId &&
      actionDrawer?.type === ChatActionType.CREATE_INVOICE
    ) {
      fetchOrderDetails({
        orderId: Number(actionDrawer?.entityId),
        workspaceId: workspaceId,
        dispatchFilters: false,
        body: {
          includeInvoice: true,
          includeTax: true,
          includeCustomer: true,
          includePromotions: true,
          customerId: actionDrawer?.customerId,
        },
      });
    }
  }, [actionDrawer]);

  useEffect(() => {
    if (
      fetchOrderDetailsResponse?.isSuccess &&
      fetchOrderDetailsResponse?.data
    ) {
      setListOptions(fetchOrderDetailsResponse?.data?.lines);
      setInvoiceDetails({
        ...invoiceDetails,
        orderNumbers: [
          {
            refOrderNumber: fetchOrderDetailsResponse?.data?.refOrderNumber,
            orderId: fetchOrderDetailsResponse?.data?.id,
            orderDate: fetchOrderDetailsResponse?.data?.documentDate,
            orderValue: fetchOrderDetailsResponse?.data?.totalWithTax,
          },
        ],
      });
    }
  }, [fetchOrderDetailsResponse]);

  useEffect(() => {
    if (invoiceDetails?.disableAmount) {
      let totalAmount = 0;
      listOptions?.forEach((line) => {
        if (line?.editedAmt) {
          totalAmount += Number(line?.editedAmt);
        }
      });
      setInvoiceDetails({
        ...invoiceDetails,
        invoiceAmount: toMajorCurrency(totalAmount).toString(),
      });
    }
  }, [listOptions]);

  useEffect(() => {
    if (createInvoiceResponse?.isSuccess) {
      if (uploadedFiles?.length !== 0) {
        uploadFilesToS3(createInvoiceResponse?.data?.invoicesId);
      } else {
        dispatch(closeChatActionDrawer());
      }
    } else if (createInvoiceResponse?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Failed to create an invoice',
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [createInvoiceResponse]);

  return (
    <Drawer
      open={actionDrawer?.open}
      // onClose={(e, reason) => {
      //   if (reason !== 'backdropClick') {
      //     onClosePriceDrawer();
      //   }
      // }}
      onClose={onClosePriceDrawer}
      anchor="right"
      PaperProps={{
        sx: {
          width: view === 'default' ? '32%' : '65%',
          overflowX: 'hidden',
          zIndex: 99,
        },
      }}
      ModalProps={{
        sx: { zIndex: 999 },
        // onBackdropClick: () => {},
      }}
      id="chat-drawer-root"
    >
      <div className="chat-drawer-main">
        <div className="header">
          <div className="title">
            {actionDrawer?.isRedirectFromZoAI ? (
              <div className="invoice-header-action" onClick={goToZoeyChat}>
                <COMMS_SVGS.RightArrow className="arrow" />
                <span
                  style={{ ...theme.fontConfig.semiBold, ...{ fontSize: 16 } }}
                >
                  Back
                </span>
              </div>
            ) : null}
            <div>
              {actionDrawer?.type === ChatActionType.CREATE_INVOICE_ACTION ? (
                <span
                  className="comms-font-size-medium sub-heading-truncate"
                  style={{
                    ...theme.fontConfig.semiBold,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                  }}
                >
                  <span
                    style={{
                      fontSize: 12,
                      color: '#808285',
                      ...theme.fontConfig.regular,
                    }}
                  >
                    Upload Invoice
                  </span>
                  <span
                    style={{
                      display: 'flex',
                      justifyContent: 'start',
                      alignContent: 'center',
                      alignItems: 'center',
                      fontSize: 14,
                      gap: '6px',
                    }}
                  >
                    {/* <Avatar
                      size="mini"
                      title={senderName}
                      id={id}
                      emojiId={emojiId}
                    /> */}
                    <ZoAvatar title={senderName} />
                    <span style={{ fontSize: 16, color: '#1D1D22' }}>
                      {senderName}
                    </span>
                  </span>
                </span>
              ) : fetchOrderDetailsResponse?.isLoading ? (
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: '1rem' }}
                  width={100}
                />
              ) : (
                <>
                  <span className="heading" style={theme.fontConfig.regular}>
                    {actionDrawer?.type + ` for order`}
                  </span>
                  <div className="sub-heading">
                    <span
                      className="comms-font-size-medium sub-heading-order-number"
                      style={theme.fontConfig.semiBold}
                    >
                      {fetchOrderDetailsResponse?.data?.refOrderNumber}
                    </span>
                    <span
                      className="sub-heading-of"
                      style={theme.fontConfig.regular}
                    >
                      &nbsp;of&nbsp;&nbsp;
                    </span>
                    {/* <Avatar
                      size="x_mini"
                      title={senderName}
                      id={currentChannel?.id}
                      emojiId={currentChannel?.emojiId}
                      variant="user"
                    /> */}
                    <ZoAvatar title={senderName} />
                    <span
                      className="comms-font-size-medium sub-heading-truncate"
                      style={theme.fontConfig.semiBold}
                    >
                      {senderName}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
          <div className="dispatch-note-reset-btn">
            <div style={{ width: 40 }}>
              {getString({
                text: 'Reset',
                fontSize: '14px',
                fontColor: '#32A7E8',
                fontStyle: 'semibold',
                style: { cursor: 'pointer', fontWeight: '500' },
                onClick: () => {
                  cancelUpload();
                },
                marginTop: '0px',
                marginBottom: '0px',
              })}
            </div>
            <Tooltip title="Close">
              <div className="close" onClick={onClosePriceDrawer}>
                <COMMS_SVGS.CloseCross
                  // color={colors.gray.primary}
                  // onClick={onClosePriceDrawer}
                  style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                />
              </div>
            </Tooltip>
          </div>

          {/* <COMMS_SVGS.CloseCross
            color={colors.gray.primary}
            onClick={onClosePriceDrawer}
            style={{ cursor: 'pointer' }}
          /> */}
        </div>
        <div className="divider" />
        {fetchOrderDetailsResponse?.isLoading ? (
          <div style={{ padding: 12 }}>
            <ChatActionCardSkeleton />
          </div>
        ) : fetchOrderDetailsResponse?.isError ? (
          <div style={{ padding: 12 }}>
            <span style={{ ...theme.fontConfig.regular }}>
              Something went wrong!
            </span>
          </div>
        ) : fetchOrderDetailsResponse?.data?.status === 'Billed' ? (
          <div style={{ padding: 12, flex: 1 }}>
            <span style={{ ...theme.fontConfig.regular }}>
              Invoice already created
            </span>
          </div>
        ) : (
          <div
            className="contents"
            style={{
              backgroundColor: '#F1F2F4',
              margin: 0,
              paddingLeft: 16,
              paddingRight: 16,
            }}
          >
            {createInvoiceResponse?.isError && (
              <span
                className="action-bar-error comms-font-size-regular"
                style={{
                  ...theme.fontConfig.regular,
                  color: colors.persianRed.color,
                }}
              >
                Failed to create invoice
              </span>
            )}
            {view === 'default' ? (
              <ChatActionCreateInvoiceForm
                setDispatchNoteData={setDispatchNoteData}
                // setDispatchNoteData={() => {}}
                setInvoiceDetails={setInvoiceDetails}
                dispatchNoteData={dispatchNoteData}
                setActiveSelectionOption={setActiveSelectionOption}
                activeSelectOption={activeSelectOption}
                errorInput={errorInput}
                invoiceDetails={invoiceDetails}
                onChange={onChange}
                onUpload={onUpload}
                uploadedFiles={uploadedFiles}
                handleRemoveFile={handleRemoveFile}
                currentOrder={fetchOrderDetailsResponse?.data}
                uploadError={uploadError}
                isFileLoading={
                  invoiceParsedDataResponse?.isLoading ||
                  invoiceParsedDataResponse?.isFetching
                }
                isInvoiceGettingParsed={
                  invoiceParsedDataResponse?.isLoading ||
                  invoiceParsedDataResponse?.isFetching
                }
              />
            ) : (
              <ChatActionCreateInvoiceEdit
                lines={listOptions}
                updateView={() => setView('default')}
                onChangeInvoiceQty={onChangeInvoiceQty}
              />
            )}
          </div>
        )}
        {!fetchOrderDetailsResponse?.isLoading &&
          !fetchOrderDetailsResponse?.isError &&
          fetchOrderDetailsResponse?.data?.status !== 'Billed' && (
            <div className="action-footer">
              <div className="action-bar">
                {view === 'default' &&
                  invoiceDetails?.orderNumbers?.length === 1 && (
                    <span
                      style={{
                        ...theme.fontConfig.semiBold,
                        color: '#808285',
                        borderColor: '#808285',
                      }}
                      onClick={onEditLines}
                      className="action-button-custom comms-font-size-regular"
                    >
                      Edit Lines & Create
                    </span>
                  )}
                <button
                  style={{
                    ...theme.fontConfig.semiBold,
                    fontWeight: '500',
                    backgroundColor: 'rgb(51, 167, 232)',
                  }}
                  onClick={() => {
                    if (!currentChannel?.isLockedCustomer) {
                      onCreateInvoiceBtnClick();
                      console.log('SSSSSSS');
                    } else {
                      setToastMsg({
                        toast: true,
                        toastType: ToastType.ERROR,
                        msg: `${
                          currentChannel?.channelName ?? 'customer'
                        } is Locked`,
                        title: `Error`,
                      });
                    }
                  }}
                  className="comms-font-size-regular"
                  disabled={isLoading}
                >
                  {isLoading ? 'Please wait...' : 'Send Invoice'}
                </button>
              </div>
            </div>
          )}
      </div>
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </Drawer>
  );
};
