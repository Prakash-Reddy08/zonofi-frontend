import React, { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import './invoice-form.scss';
import { CommonButton, ZoHubInputText } from '../../components';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import {
  ChannelDetails,
  dispatch,
  DispatchNoteState,
  ErrorVariants,
  getWorkspaceId,
  InvoiceLine,
  ItemList,
  showToast,
  useAppSelector,
  useCreateInvoiceMutation,
  useLazyGetInvoiceParsedDataQuery,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/zono-money-store';
import { isEmpty, isNil, isUndefined } from 'lodash';
import { FileUploadOutput } from '@zonofi/common/types/interface';
import { UploadToS3 } from '@zonofi/common/functions/s3-upload';
import { parseDate } from '../../helper';
import { InvoiceDetailsProps } from '../hooks';
import { TextField } from '@mui/material';
import { SELLER_WEBAPP_ROUTES } from '../../constants';
import InvoiceDipatchNoteForm from '../create-dispatch-note/components/invoice-dipatch-note-form';
import {
  getCurrencySign,
  isValidCurrencyAmount,
} from '@zonofi/common/functions/format-amount';

interface InvoiceFormProps {
  orderId: string;
  orderNo: string;
  orderNumId: string;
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
  uploadedFileDetails: FileUploadOutput | undefined;
  setUploadedFileDetails: (val: FileUploadOutput | undefined) => void;
  dispatchNoteData: DispatchNoteState;
  setDispatchNoteData: React.Dispatch<React.SetStateAction<DispatchNoteState>>;
  invoiceDetails: InvoiceDetailsProps;
  setInvoiceDetails: React.Dispatch<React.SetStateAction<InvoiceDetailsProps>>;
  channelDetailsApiResponse: ChannelDetails | undefined;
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
  channelDetailsApiResponse,
}) => {
  const navigate = useNavigate();

  const [fetchInvoiceParsedData, invoiceParsedDataResponse] =
    useLazyGetInvoiceParsedDataQuery();

  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();

  const [createInvoice, createInvoiceResponse] = useCreateInvoiceMutation();
  const [createInvoiceWithFile, createInvoiceWithFileResponse] =
    useCreateInvoiceMutation();
  const workspaceId = useAppSelector(getWorkspaceId);

  useEffect(() => {
    if (!isEmpty(uploadedFiles) && channelDetailsApiResponse) {
      const formData = new FormData();
      const activity = {
        type: 'upload',
        intent: 'invoice',
        channelId: channelDetailsApiResponse?.id,
        inviteId: customerId,
        workspaceId: workspaceId,
        text: 'Upload Invoice',
      };
      formData.append('activity', JSON.stringify(activity));
      formData.append('file', uploadedFileDetails!.file);
      fetchInvoiceParsedData({
        sellerWorkspaceId: workspaceId,
        body: formData,
      });
    }
  }, [uploadedFiles, channelDetailsApiResponse]);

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
        invoiceNumber: !isUndefined(
          invoiceParsedDataResponse?.data?.invoiceNumber
        )
          ? invoiceParsedDataResponse?.data?.invoiceNumber
          : '',
        invoiceAmount: amount,
        invoiceDate: invoiceDate ?? '-',
        dueDate: dueDate ?? '-',
        note: !isUndefined(invoiceParsedDataResponse?.data?.note)
          ? invoiceParsedDataResponse?.data?.note
          : '',
      });
      setDispatchNoteData({
        ...dispatchNoteData,
        awbLrDocketNumber: !isUndefined(
          invoiceParsedDataResponse?.data?.dispatchDocNo
        )
          ? invoiceParsedDataResponse?.data?.dispatchDocNo
          : '',
        dispatchDate: !isUndefined(
          invoiceParsedDataResponse?.data?.deliveryNoteDate
        )
          ? invoiceParsedDataResponse?.data?.deliveryNoteDate
          : '',
        totalBox: '',
        totalWeight: '',
        transporterName: '',
        vehicleNumber: !isUndefined(
          invoiceParsedDataResponse?.data?.motorVehicleNo
        )
          ? invoiceParsedDataResponse?.data?.motorVehicleNo
          : '',
        driverName: '',
        driverPhoneNumber: '',
        city: '',
        pincode: !isUndefined(invoiceParsedDataResponse?.data?.Pincode)
          ? invoiceParsedDataResponse?.data?.Pincode
          : '',
        fullAddress: !isUndefined(invoiceParsedDataResponse?.data?.destination)
          ? invoiceParsedDataResponse?.data?.destination
          : '',
        customerMaster: false,
        deliveryTerms: !isUndefined(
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

  const onChangeEvent = (key: string, val: any) => {
    setDispatchNoteData((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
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
        ignoreKeys?.includes(key as keyof InvoiceDetailsProps) &&
        (invoiceDetails[key as keyof InvoiceDetailsProps]?.length === 0 ||
          invoiceDetails[key as keyof InvoiceDetailsProps] === null ||
          invoiceDetails[key as keyof InvoiceDetailsProps] === '0')
      ) {
        isValid = false;
        setErrorInput(key);
        break;
      }
    }
    if (dispatchNoteData?.isDispatchSelected) {
      const invoiceDispatchDetails = ['awbLrDocketNumber', 'dispatchDate'];

      for (const eachKey of invoiceDispatchDetails) {
        const typedKey = eachKey as keyof DispatchNoteState;
        if (
          isNil(dispatchNoteData[typedKey]) ||
          isEmpty(dispatchNoteData[typedKey]) ||
          dispatchNoteData[typedKey] === '0'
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
    const isValid = validateForm();
    if (!isValid) {
      return;
    }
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
  };

  const isLoading = useMemo(
    () => createInvoiceResponse?.isLoading,
    [createInvoiceResponse]
  );

  const isParseUploadedInvoiceLoading = useMemo(
    () => invoiceParsedDataResponse?.isLoading,
    [invoiceParsedDataResponse]
  );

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
    <div className="invoice-form-container">
      <div className="invoice-form-container-header">
        <span className="invoice-form-container-header-text font-semibold">
          INVOICE DETAILS
        </span>
        <span className="invoice-form-container-header-description font-regular">
          The information below is pre-populated from the uploaded image{' '}
        </span>
      </div>
      <div className="invoice-form-container-input font-regular">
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
              fontFamily: 'Segoe-UI-VF',
            },
          }}
          customZoInputContainerStyle={{
            fontFamily: 'Segoe-UI-VF',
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
              fontFamily: 'Segoe-UI-VF',
            },
          }}
          customZoInputContainerStyle={{
            fontFamily: 'Segoe-UI-VF',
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
          startAdornment={getCurrencySign()}
          inputFieldProps={{
            name: 'Invoice Amount',
            value: invoiceDetails?.invoiceAmount,
            onChange: (e) => {
              const raw = e.target.value;
              if (isValidCurrencyAmount(raw)) {
                onChange(raw, 'invoiceAmount');
              }
            },
            style: {
              width: '100%',
              fontSize: '16px',
              lineHeight: '22px',
              fontWeight: 500,
              fontFamily: 'Segoe-UI-VF',
            },
          }}
          customZoInputContainerStyle={{
            fontFamily: 'Segoe-UI-VF',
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
              fontFamily: 'Segoe-UI-VF',
              '& .MuiFormLabel-root': {
                fontSize: 13,
              },
              '& .MuiOutlinedInput-root': {
                height: 42,
                padding: '6px',
                fontSize: 14,
                fontFamily: 'Segoe-UI-VF',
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
              fontFamily: 'Segoe-UI-VF',
              '& .MuiFormLabel-root': {
                fontSize: 13,
              },
              '& .MuiOutlinedInput-root': {
                height: 42,
                padding: '6px',
                fontSize: 14,
                fontFamily: 'Segoe-UI-VF',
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
            fontFamily: 'Segoe-UI-VF',
            width: '100%',
          }}
        />
        <div className="invoice-form-container-input-dispatch-note-form">
          <InvoiceDipatchNoteForm
            invoiceDetails={invoiceDetails}
            dispatchNoteData={dispatchNoteData}
            onChange={onChangeEvent}
            errorInput={errorInput}
          />
        </div>
      </div>
      <div className="invoice-form-container-footer">
        <CommonButton
          onPress={onCreateInvoiceBtnClick}
          text="Create Dispatch"
          disabled={isLoading || isParseUploadedInvoiceLoading}
          loading={isLoading}
          spinnerColor="#ffffff"
          buttonStyle="invoice-form-container-footer-btn"
        />
      </div>
    </div>
  );
};
