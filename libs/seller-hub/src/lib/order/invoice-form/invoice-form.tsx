import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './invoice-form.scss';
import { Text, View } from '../../common';
import { ZoHubInputText } from '../../components';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import {
  dispatch,
  dispatchNoteInitialState,
  DispatchNoteState,
  ErrorVariants,
  getSellerWorkspaceId,
  InvoiceLine,
  ItemList,
  showToast,
  useAppSelector,
  useCreateInvoiceMutation,
  useLazyGetChannelDetailsQuery,
  useLazyGetInvoiceParsedDataQuery,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/zono-money-store';
import _ from 'lodash';
import { FileUploadOutput, UploadToS3 } from '@zonofi/common';
import { parseDate } from '../../helper';
import { InvoiceDetailsProps } from '../hooks';
import { TextField } from '@mui/material';
import { SELLER_WEBAPP_ROUTES } from '../../constants';

interface InvoiceFormProps {
  orderId: string;
  orderNo: string;
  orderNumId;
  string;
  refOrderNo: string;
  customerId: string;
  uploadedFiles: FileUploadOutput[];
  setUploadedFiles: (val: FileUploadOutput[]) => void;
  activeSelectOption: string;
  setActiveSelectionOption: (val: string) => void;
  errorInput: string;
  setErrorInput: (val: string) => void;
  uploadError: string;
  setUploadError: (val: string) => void;
  listOptions: InvoiceLine[];
  setListOptions: (val: InvoiceLine[]) => void;
  uploadedFileDetails: File | undefined;
  setUploadedFileDetails: (val: File | undefined) => void;
  dispatchNoteData: DispatchNoteState;
  setDispatchNoteData: (val: DispatchNoteState) => void;
  invoiceDetails: InvoiceDetailsProps;
  setInvoiceDetails: (val: InvoiceDetailsProps) => void;
}

export const InvoiceForm: React.FC<InvoiceFormProps> = ({
  orderId,
  orderNumId,
  orderNo,
  refOrderNo,
  customerId,
  uploadedFiles,
  setUploadedFiles,
  activeSelectOption,
  setActiveSelectionOption,
  errorInput,
  setErrorInput,
  uploadError,
  setUploadError,
  listOptions,
  setListOptions,
  uploadedFileDetails,
  setUploadedFileDetails,
  dispatchNoteData,
  setDispatchNoteData,
  invoiceDetails,
  setInvoiceDetails,
}) => {
  const navigate = useNavigate();
  const [fetchInvoiceParsedData, invoiceParsedDataResponse] =
    useLazyGetInvoiceParsedDataQuery();

  const [channelDetailsApi, channelDetailsResponse] =
    useLazyGetChannelDetailsQuery();

  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();

  const [createInvoice, createInvoiceResponse] = useCreateInvoiceMutation();
  const [createInvoiceWithFile, createInvoiceWithFileResponse] =
    useCreateInvoiceMutation();
  const workspaceId = useAppSelector(getSellerWorkspaceId);

  useEffect(() => {
    const payload = {
      workspaceId: workspaceId,
      sellerWorkspaceId: workspaceId,
      customerId: customerId,
      channelType: 'C',
    };
    channelDetailsApi(payload);
  }, []);

  useEffect(() => {
    if (!_.isEmpty(uploadedFiles) && channelDetailsResponse?.isSuccess) {
      const formData = new FormData();
      const activity = {
        type: 'upload',
        intent: 'invoice',
        channelId: channelDetailsResponse?.data?.id,
        inviteId: customerId,
        workspaceId: workspaceId,
        text: 'Upload Invoice',
      };
      formData.append('activity', JSON.stringify(activity));
      formData.append('file', uploadedFileDetails!);
      fetchInvoiceParsedData({
        sellerWorkspaceId: workspaceId,
        body: formData,
      });
    }
  }, [uploadedFiles, channelDetailsResponse]);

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

  const onChange = (val: string | any[], name: string) => {
    setErrorInput('');
    setInvoiceDetails((prevState) => {
      return { ...prevState, [name]: val };
    });
  };

  const validateForm = () => {
    let isValid = true;
    const ignoreKeys = [
      'invoiceNumber',
      'invoiceAmount',
      'invoiceDate',
      'orderNumbers',
    ];
    for (let i = 0; i < Object.keys(invoiceDetails)?.length; i++) {
      const key = Object.keys(invoiceDetails)[i];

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

      for (const eachKey of invoiceDispatchDetails) {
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
            uri: item.uri!.toString(),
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
        if (
          dispatchNoteData?.awbLrDocketNumber &&
          dispatchNoteData?.dispatchDate &&
          dispatchNoteData?.isDispatchSelected
        ) {
          createInvoiceWithFile({
            workspaceId: workspaceId,
            docs: presignedUrls?.join(','),
            invoiceAmount: Number(
              invoiceDetails?.invoiceAmount?.replace(/[, ]/g, '')
            ),
            invoiceDate: invoiceDetails?.invoiceDate,
            dueDate: invoiceDetails?.dueDate,
            docNumber: invoiceDetails?.invoiceNumber,
            inviteId: customerId,
            description: invoiceDetails?.note,
            orderIds: orderNumId ? [orderNumId] : [],
            itemList: itemList,
            isVersionTwo: true,
            dispatchDetails: {
              dispatchDocNumber: dispatchNoteData?.awbLrDocketNumber,
              dispatchDate: dispatchNoteData?.dispatchDate,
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
          createInvoiceWithFile({
            workspaceId: workspaceId,
            docs: presignedUrls?.join(','),
            invoiceAmount: Number(
              invoiceDetails?.invoiceAmount?.replace(/[, ]/g, '')
            ),
            invoiceDate: invoiceDetails?.invoiceDate,
            dueDate: invoiceDetails?.dueDate,
            docNumber: invoiceDetails?.invoiceNumber,
            inviteId: customerId,
            description: invoiceDetails?.note,
            orderIds: orderNumId ? [Number(orderNumId)] : [],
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
          createInvoiceWithFile({
            workspaceId: workspaceId,
            docs: presignedUrls?.join(','),
            invoiceAmount: Number(
              invoiceDetails?.invoiceAmount?.replace(/[, ]/g, '')
            ),
            invoiceDate: invoiceDetails?.invoiceDate,
            dueDate: invoiceDetails?.dueDate,
            docNumber: invoiceDetails?.invoiceNumber,
            inviteId: customerId,
            description: invoiceDetails?.note,
            orderIds: orderNumId ? [Number(orderNumId)] : [],
            dispatchDetails: {
              dispatchDocNumber: dispatchNoteData?.awbLrDocketNumber,
              dispatchDate: dispatchNoteData?.dispatchDate,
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
          createInvoiceWithFile({
            workspaceId: workspaceId,
            docs: presignedUrls?.join(','),
            invoiceAmount: Number(
              invoiceDetails?.invoiceAmount?.replace(/[, ]/g, '')
            ),
            invoiceDate: invoiceDetails?.invoiceDate,
            dueDate: invoiceDetails?.dueDate,
            docNumber: invoiceDetails?.invoiceNumber,
            inviteId: customerId,
            description: invoiceDetails?.note,
            orderIds: orderNumId ? [Number(orderNumId)] : [],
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
  };

  const onCreateInvoiceBtnClick = async () => {
    console.log('crrrrrr');
    const isValid = validateForm();
    console.log(isValid, 'retutn is Valid');
    if (!isValid) {
      return;
    }
    if (invoiceDetails?.disableAmount) {
      const itemList: ItemList[] = [];
      listOptions?.forEach((line) => {
        if (!_.isUndefined(line?.editedQty) && line?.editedQty !== 0) {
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
        inviteId: customerId,
        description: invoiceDetails?.note,
        orderIds: orderNumId ? [Number(orderNumId)] : [],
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
        invoiceDate: invoiceDetails?.invoiceDate,
        dueDate: invoiceDetails?.dueDate,
        docNumber: invoiceDetails?.invoiceNumber,
        inviteId: customerId,
        description: invoiceDetails?.note,
        orderIds: orderNumId ? [Number(orderNumId)] : [],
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
    if (createInvoiceResponse?.isSuccess) {
      if (uploadedFiles?.length !== 0) {
        uploadFilesToS3(createInvoiceResponse?.data?.id);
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

  useEffect(() => {
    if (createInvoiceWithFileResponse?.isSuccess) {
      console.log('Invoice Created Successfully !');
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
      navigate(
        `${SELLER_WEBAPP_ROUTES.CREATE_INVOICE_SUCCESS}?orderNo=${refOrderNo}&invoiceNo=${invoiceDetails?.invoiceNumber}`
      );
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
  }, [createInvoiceWithFileResponse]);

  return (
    <View className="invoice-form-container">
      <View className="invoice-form-container-header">
        <Text className="invoice-form-container-header-text font-semibold">
          INVOICE DETAILS
        </Text>
        <Text className="invoice-form-container-header-description font-regular">
          The information below is pre-populated from the uploaded image{' '}
        </Text>
      </View>
      <View className="invoice-form-container-input font-regular">
        <ZoHubInputText
          label="Order Numbers"
          name="Order Numbers"
          onBlur={() => {}}
          borderColor="#8C8C8C"
          disabled
          inputFieldProps={{
            name: 'Order Number',
            value: `#${refOrderNo}`,
            style: {
              width: '100%',
              fontSize: '16px',
              lineHeight: '22px',
              fontWeight: 500,
              fontFamily: 'TTHoves-Regular',
            },
          }}
          customZoInputContainerStyle={{
            fontFamily: 'TTHoves-Regular',
          }}
          inputLabelProps={{
            className: 'invoice-form-container-input-label font-regular',
            style: {
              paddingInline: '2px',
            },
          }}
        />
        <ZoHubInputText
          label="Invoice Number"
          name="Invoice Number"
          onBlur={() => {}}
          borderColor="#8C8C8C"
          inputFieldProps={{
            name: 'Invoice Number',
            value: invoiceDetails?.invoiceNumber,
            onChange: (e) => {
              onChange(e.target.value, 'invoiceNumber');
            },
            style: {
              width: '100%',
              fontSize: '16px',
              lineHeight: '22px',
              fontWeight: 500,
              fontFamily: 'TTHoves-Regular',
            },
          }}
          customZoInputContainerStyle={{
            fontFamily: 'TTHoves-Regular',
          }}
          inputLabelProps={{
            className: 'invoice-form-container-input-label font-regular',
            style: {
              paddingInline: '2px',
            },
          }}
        />
        <ZoHubInputText
          label="Invoice Amount"
          name="Invoice Amount"
          onBlur={() => {}}
          borderColor="#8C8C8C"
          startAdornment={'₹'}
          inputFieldProps={{
            name: 'Invoice Amount',
            value: invoiceDetails?.invoiceAmount,
            onChange: (e) => {
              onChange(e.target.value, 'invoiceAmount');
            },
            style: {
              width: '100%',
              fontSize: '16px',
              lineHeight: '22px',
              fontWeight: 500,
              fontFamily: 'TTHoves-Regular',
            },
          }}
          customZoInputContainerStyle={{
            fontFamily: 'TTHoves-Regular',
          }}
          inputLabelProps={{
            className: 'invoice-form-container-input-label font-regular',
            style: {
              paddingInline: '2px',
            },
          }}
        />
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label={'Invoice Date'}
            value={
              invoiceDetails?.invoiceDate
                ? dayjs(invoiceDetails?.invoiceDate)
                : null
            }
            format="DD/MM/YYYY"
            onChange={(e: any) => {
              onChange(e, 'invoiceDate');
            }}
            slotProps={{
              textField: {
                required: true,
                error: errorInput === 'invoiceDate' || false,
                helperText:
                  errorInput === 'invoiceDate' ? 'Required field' : null,
              },
            }}
            // style={{
            //   height:40,
            //   borderRadius:4
            // }}
            sx={{
              fontSize: '14px',
              lineHeight: '20px',
              width: '100%',
              borderRadius: 8,
              flex: 1,
              fontFamily: 'TTHoves-Regular',
              '& .MuiFormLabel-root': {
                fontSize: 13,
              },
              '& .MuiOutlinedInput-root': {
                height: 42,
                padding: '6px',
                fontSize: 14,
                fontFamily: 'TTHoves-Regular',
                fontWeight: 500,
                color: `rgb(${9}, ${30}, ${66})`,
                borderRadius: '8px',
              },
            }}
          />
        </LocalizationProvider>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DatePicker
            label={'Due Date'}
            value={
              invoiceDetails?.dueDate ? dayjs(invoiceDetails?.dueDate) : null
            }
            format="DD/MM/YYYY"
            onChange={(e: any) => {
              onChange(e, 'dueDate');
            }}
            slotProps={{
              textField: {
                required: false,
              },
            }}
            sx={{
              fontSize: '14px',
              lineHeight: '20px',
              width: '100%',

              flex: 1,
              fontFamily: 'TTHoves-Regular',
              '& .MuiFormLabel-root': {
                fontSize: 13,
              },
              '& .MuiOutlinedInput-root': {
                height: 42,
                padding: '6px',
                fontSize: 14,
                fontFamily: 'TTHoves-Regular',
                fontWeight: 500,
                color: `rgb(${9}, ${30}, ${66})`,
                borderRadius: '8px',
              },
            }}
          />
        </LocalizationProvider>
        <TextField
          id="outlined-multiline-static"
          variant="outlined"
          label="Note"
          multiline
          rows={3}
          placeholder="Enter message"
          name={'note'}
          value={invoiceDetails?.note}
          inputProps={{
            style: { fontSize: 13 },
            maxLength: 250,
          }}
          InputLabelProps={{ style: { fontSize: 13 } }}
          InputProps={{
            sx: { borderRadius: '8px', width: '100%' },
          }}
          onChange={(e) => onChange(e?.target?.value, 'note')}
          style={{
            flex: 1,
            fontFamily: 'TTHoves-Regular',
            width: '100%',
          }}
        />
      </View>
      <View className="invoice-form-container-footer">
        <View
          className="invoice-form-container-footer-btn"
          onPress={onCreateInvoiceBtnClick}
        >
          <Text className="invoice-form-container-footer-btn-text font-semibold">
            Create Dispatch
          </Text>
        </View>
      </View>
    </View>
  );
};
