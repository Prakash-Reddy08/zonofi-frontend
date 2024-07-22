import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  Strings,
  ThemeContext,
  ToastType,
  TostMsg,
  colors,
  getDocumentAsync,
  getFileSize,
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
  updateChatActionDrawer,
  useAppSelector,
  useCreateInvoiceMutation,
  useGetOrderDetailsMutation,
  useUploadWorkspaceDocumentsMutation,
  useLazyGetInvoiceParsedDataQuery,
  getSelectedPrincipalAccount,
  openZoeyDrawer,
  getSelectedThreadCustomer,
} from '@zonofi/seller-rtk-store';
import { Drawer, Skeleton } from '@mui/material';
import { Avatar } from '../../../avatar';
import { ChatActionCardSkeleton } from '../../cards/chat-action-card-skeleton';
import { ChatActionCreateInvoiceForm } from './chat-action-create-invoice-form';
import { ChatActionCreateInvoiceEdit } from './chat-action-create-invoice-edit';
import { COMMS_SVGS } from '@zonofi/communication-components';
import './chat-action-create-invoice-drawer.scss';
import _, { isUndefined } from 'lodash';
import moment from 'moment';
import { UploadToS3, FileUploadOutput, ChatActionType } from '@zonofi/common';
import uuid from 'react-native-uuid';
import { Toast } from '@zonofi/seller-design-system';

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

const ALLOWED_FILE_TYPES = [
  // 'application/vnd.ms-excel',
  // 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  // 'text/csv',
  // 'text/plain',
  // 'application/vnd.ms-excel.sheet.binary.macroEnabled.12',
  'application/pdf',
  'image/jpeg',
  'image/png',
];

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

export const ChatActionCreateInvoiceDrawer: React.FC<{}> = () => {
  const theme = useContext(ThemeContext).theme;
  const [view, setView] = useState<'default' | 'editLines'>('default');
  const [errorInput, setErrorInput] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [listOptions, setListOptions] = useState<InvoiceLine[]>([]);
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [invoiceDetails, setInvoiceDetails] = useState<{
    orderNumbers: OrderNumbers[];
    invoiceNumber: string;
    invoiceAmount: string;
    invoiceDate: any;
    dueDate: any;
    disableAmount: boolean;
    note: string;
  }>({
    orderNumbers: [],
    invoiceNumber: '',
    invoiceAmount: '',
    invoiceDate: new Date()?.toISOString(),
    dueDate: '',
    disableAmount: false,
    note: '',
  });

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

  const selectedCustomer = useAppSelector(getSelectedThreadCustomer);
  const isActive = selectedCustomer
    ? selectedCustomer?.isActive === 1
      ? true
      : false
    : true;

  const [uploadedFiles, setUploadedFiles] = useState<FileUploadOutput[]>([]);

  const goToZoeyChat = () => {
    dispatch(closeChatActionDrawer());
    dispatch(openZoeyDrawer());
  };

  useEffect(() => {
    setUploadedFiles([]);
    setErrorInput('');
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
        conversation: { id: uuid.v4() },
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

  // const parseDate = (dateString: string) => {
  //   const months: { [key: string]: number } = {
  //     jan: 0,
  //     feb: 1,
  //     mar: 2,
  //     apr: 3,
  //     may: 4,
  //     jun: 5,
  //     jul: 6,
  //     aug: 7,
  //     sep: 8,
  //     oct: 9,
  //     nov: 10,
  //     dec: 11,
  //   };

  //   function parseYear(year: string): number {
  //     return year.length === 2 ? 2000 + parseInt(year) : parseInt(year);
  //   }

  //   if (
  //     /^\d{2}-[A-Za-z]{3}-\d{2}$/.test(dateString) ||
  //     /^\d{2}-[A-Za-z]{3}-\d{4}$/.test(dateString)
  //   ) {
  //     const [day, month, year] = dateString.split('-');
  //     return new Date(
  //       parseYear(year),
  //       months[month.toLowerCase()],
  //       parseInt(day)
  //     );
  //   } else if (
  //     /^\d{2}\/[A-Za-z]{3}\/\d{2}$/.test(dateString) ||
  //     /^\d{2}\/[A-Za-z]{3}\/\d{4}$/.test(dateString)
  //   ) {
  //     const [day, month, year] = dateString.split('/');
  //     return new Date(
  //       parseYear(year),
  //       months[month.toLowerCase()],
  //       parseInt(day)
  //     );
  //   } else if (/^\d{1,2}[a-z]{2} [A-Za-z]{3}, \d{4}$/.test(dateString)) {
  //     const [dayWithSuffix, month, year] = dateString
  //       .replace(',', '')
  //       .split(' ');
  //     const day = parseInt(dayWithSuffix, 10);
  //     return new Date(parseInt(year), months[month.toLowerCase()], day);
  //   } else if (
  //     /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(dateString)
  //   ) {
  //     return new Date(dateString);
  //   } else {
  //     return new Date(dateString);
  //   }
  // };

  useEffect(() => {
    if (
      invoiceParsedDataResponse?.isSuccess &&
      invoiceParsedDataResponse?.data
    ) {
      const parsedInvoiceDate =
        invoiceParsedDataResponse?.data?.invoiceDate ?? new Date()?.toString();

      const invoiceDate = moment(parsedInvoiceDate).toISOString();

      const parsedDueDate: string =
        invoiceParsedDataResponse?.data?.dueDate ?? parsedInvoiceDate;
      const dueDate = moment(parsedDueDate).toISOString();

      setInvoiceDetails({
        ...invoiceDetails,
        invoiceNumber: !_.isUndefined(
          invoiceParsedDataResponse?.data?.invoiceNumber
        )
          ? invoiceParsedDataResponse?.data?.invoiceNumber
          : '',
        invoiceAmount: !_.isUndefined(
          invoiceParsedDataResponse?.data?.invoiceAmount
        )
          ? invoiceParsedDataResponse?.data?.invoiceAmount
          : '',
        invoiceDate: invoiceDate ?? '-',
        dueDate: dueDate ?? '-',
        note: !_.isUndefined(invoiceParsedDataResponse?.data?.note)
          ? invoiceParsedDataResponse?.data?.note
          : '',
      });
    }
  }, [invoiceParsedDataResponse]);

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
    setInvoiceDetails({
      orderNumbers: [],
      invoiceNumber: '',
      invoiceAmount: '',
      invoiceDate: '',
      dueDate: '',
      disableAmount: false,
      note: '',
    });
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
      const ignoreKeys =
        actionDrawer?.type === ChatActionType.CREATE_INVOICE
          ? ['note', 'presignedUrls']
          : ['note', 'presignedUrls', 'dueDate', 'orderNumbers'];
      if (
        !ignoreKeys?.includes(key) &&
        (invoiceDetails[key]?.length === 0 ||
          invoiceDetails[key] === null ||
          invoiceDetails[key] === '0')
      ) {
        isValid = false;
        setErrorInput(key);
        break;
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
        subType: 'invoice_copy',
        sequenceNo: (index + 1).toString(),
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
              UnitPrice: Number(line?.unitPrice),
              lineTotal: Number(line?.editedAmt),
              lineTotalWithTax: Number(line?.editedAmt),
              lineDiscount: 0,
              ptrDiscAmt: Number(line?.discountedUnitPrice),
              productTitle: line?.productVariant?.translations?.[0]?.name,
              MRP: Number(line?.unitPrice),
              PTR: Number(line?.unitPrice),
              freeQuantity: 0,
            });
          }
        });
        createInvoice({
          workspaceId: workspaceId,
          docs: presignedUrls?.join(','),
          invoiceAmount: Number(
            invoiceDetails?.invoiceAmount?.replace(/[, ]/g, '')
          ),
          invoiceDate: invoiceDetails?.invoiceDate,
          dueDate: invoiceDetails?.dueDate,
          docNumber: invoiceDetails?.invoiceNumber,
          inviteId: actionDrawer?.customerId,
          description: invoiceDetails?.note,
          orderIds: [fetchOrderDetailsResponse?.data?.id],
          itemList: itemList,
          isVersionTwo: true,
        });
      } else {
        createInvoice({
          workspaceId: workspaceId,
          docs: presignedUrls?.join(','),
          invoiceAmount: Number(
            invoiceDetails?.invoiceAmount?.replace(/[, ]/g, '')
          ),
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
        });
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
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.SEND_PRICES,
        suggestions: [],
        entityId: null,
        customerId: '',
        timetoken: '',
      })
    );
  };

  const onCreateInvoiceBtnClick = async () => {
    const isValid = validateForm();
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
            UnitPrice: Number(line?.unitPrice),
            lineTotal: Number(line?.editedAmt),
            lineTotalWithTax: Number(line?.editedAmt),
            lineDiscount: 0,
            ptrDiscAmt: Number(line?.discountedUnitPrice),
            productTitle: line?.productVariant?.translations?.[0]?.name,
            MRP: Number(line?.unitPrice),
            PTR: Number(line?.unitPrice),
            freeQuantity: 0,
          });
        }
      });
      createInvoice({
        workspaceId: workspaceId,
        invoiceAmount: Number(
          invoiceDetails?.invoiceAmount?.replace(/[, ]/g, '')
        ),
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
      });
    } else {
      createInvoice({
        workspaceId: workspaceId,
        invoiceAmount: Number(
          invoiceDetails?.invoiceAmount?.replace(/[, ]/g, '')
        ),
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
        invoiceAmount: totalAmount?.toFixed(2),
      });
    }
  }, [listOptions]);

  useEffect(() => {
    if (createInvoiceResponse?.isSuccess) {
      if (uploadedFiles?.length !== 0) {
        uploadFilesToS3(createInvoiceResponse?.data?.invoicesId);
      } else {
        dispatch(
          updateChatActionDrawer({
            open: false,
            type: ChatActionType.SEND_PRICES,
            suggestions: [],
            entityId: null,
            customerId: '',
            timetoken: '',
          })
        );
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
      onClose={(e, reason) => {
        if (reason !== 'backdropClick') {
          onClosePriceDrawer();
        }
      }}
      anchor="right"
      PaperProps={{
        sx: {
          width: view === 'default' ? '30%' : '65%',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
      ModalProps={{
        sx: { zIndex: 999999999 },
        onBackdropClick: () => {},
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
                  style={theme.fontConfig.semiBold}
                >
                  Upload Invoice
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
                    <Avatar
                      size="x_mini"
                      title={currentChannel?.channelName}
                      id={currentChannel?.id}
                      emoji={currentChannel?.emojiId}
                    />
                    <span
                      className="comms-font-size-medium sub-heading-truncate"
                      style={theme.fontConfig.semiBold}
                    >
                      {currentChannel?.channelName}
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
          <COMMS_SVGS.CloseCross
            color={colors.gray.primary}
            onClick={onClosePriceDrawer}
            style={{ cursor: 'pointer' }}
          />
        </div>
        <div className="divider" />
        {fetchOrderDetailsResponse?.isLoading ? (
          <div style={{ padding: 24 }}>
            <ChatActionCardSkeleton />
          </div>
        ) : fetchOrderDetailsResponse?.isError ? (
          <div style={{ padding: 24 }}>
            <span style={{ ...theme.fontConfig.regular }}>
              Something went wrong!
            </span>
          </div>
        ) : fetchOrderDetailsResponse?.data?.status === 'Billed' ? (
          <div style={{ padding: 24, flex: 1 }}>
            <span style={{ ...theme.fontConfig.regular }}>
              Invoice already created
            </span>
          </div>
        ) : (
          <div
            className="contents"
            style={{
              backgroundColor: colors.white.color,
              margin: 0,
              paddingLeft: 24,
              paddingRight: 24,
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
                isInvoiceGettingParsed={invoiceParsedDataResponse?.isLoading}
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
                      style={theme.fontConfig.semiBold}
                      onClick={onEditLines}
                      className="action-button-custom comms-font-size-regular"
                    >
                      Edit Lines & Create
                    </span>
                  )}
                <button
                  style={theme.fontConfig.semiBold}
                  onClick={() => {
                    if (isActive) {
                      onCreateInvoiceBtnClick();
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
                  {isLoading ? 'Please wait...' : 'Upload Invoice'}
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
