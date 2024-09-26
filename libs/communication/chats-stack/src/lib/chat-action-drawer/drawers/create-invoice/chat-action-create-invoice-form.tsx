import React, { useContext, useEffect, useMemo, useState } from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';

import InvoiceDipatchNoteForm from '../create-dispatch-note/components/invoice-dipatch-note-form';
import getString from '../create-dispatch-note/components/getString';
import { threadUploadInvoiceintitalProps } from './chat-action-create-invoice-drawer';

import {
  LoadingSpinner,
  SHARED_SVGS,
  ThemeContext,
  colors,
  InputText,
} from '@zonofi/shared';
import {
  Autocomplete,
  InputAdornment,
  Skeleton,
  Switch,
  TextField,
} from '@mui/material';
import { COMMS_SVGS } from '../../../assets';
import {
  CreateOrderResponse,
  getChatActionDrawer,
  getWorkspaceId,
  useAppSelector,
  OrderStatusEnum,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import {
  getFormattedAmount,
  FileUploadOutput,
  ChatActionType,
} from '@zonofi/common';
import GetString from '../create-dispatch-note/components/getString';
import { center } from '@shopify/react-native-skia';
import { borderColor, borderRadius, fontFamily } from '@mui/system';
import { dispatchNoteInitialState } from '../create-dispatch-note/create-dispatch-note';

interface OrderNumbers {
  refOrderNumber: string;
  orderId: number;
  orderValue: string;
  orderDate: string;
}

const fileOptionEnumDetails = (item: string) => {
  console.log(item, 'return the Item response');
  switch (item) {
    case 'eWay Bill':
      return 'e_way_bill';
    case 'Dispatch Note':
      return 'dispatch';
    case 'LR':
      return 'lorry_receipt';
    case 'Courier Receipt':
      return 'COURIER_RECEIPT';
    case 'Invoice':
      return '';
    default:
      return 'invoice'; // or some other default value
  }
};

// const fileOptionEnumDetails = {
//   'eWay Bill': 'e_way_bill',
//   'Dispatch Note': '',
//   'LR': 'lorry_receipt',
//   'Courier Receipt': 'COURIER_RECEIPT',
//   'Invoice': 'invoice'
// };

const fileOption = [
  'Invoice',
  'Dispatch Note',
  'eWay Bill',
  'Delivery Challan',
  'LR',
  'Courier Receipt',
];

export const ChatActionCreateInvoiceForm: React.FC<{
  setInvoiceDetails: any;
  activeSelectOption: any;
  setDispatchNoteData: any;
  dispatchNoteData: any;
  invoiceDetails: {
    orderNumbers: OrderNumbers[];
    invoiceNumber: string;
    invoiceAmount: string;
    invoiceDate: string;
    dueDate: string;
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
    // uploadType: 'image' | 'file';
  };

  onChange: (val: string | any[], name: string) => any;
  errorInput: string;
  onUpload: () => any;
  uploadedFiles: FileUploadOutput[];
  handleRemoveFile: (index: number) => any;
  currentOrder: CreateOrderResponse;
  uploadError: string;
  isFileLoading: boolean;
  isInvoiceGettingParsed: boolean;
  setActiveSelectionOption: any;
}> = ({
  setInvoiceDetails,
  activeSelectOption,
  setDispatchNoteData,
  dispatchNoteData,
  setActiveSelectionOption,
  invoiceDetails,
  onChange,
  errorInput,
  onUpload,
  uploadedFiles,
  handleRemoveFile,
  currentOrder,
  uploadError,
  isFileLoading,
  isInvoiceGettingParsed,
}) => {
  const theme = useContext(ThemeContext).theme;
  console.log(dispatchNoteData, 'return the dispatchNoteDataa');

  const [openFileOption, setOpenFileOption] = useState(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const [listOptions, setListOptions] = useState<OrderNumbers[]>([]);

  const [fetchOrders, fetchOrdersResponse] = useListOrdersMutation();
  const onChangeEvent = (key: string, val: any) => {
    setDispatchNoteData((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };

  const getOrders = () => {
    fetchOrders({
      params: {
        workspaceId: workspaceId,
      },
      body: {
        workspaceId: workspaceId,
        customerId: '',
        pageNo: 1,
        pageSize: 20,
        searchKeyword: '',
        includeSummary: true,
        includeInvoice: true,
        includeCustomer: true,
        includeStatus: true,
        includeCFA: true,
        includeDivision: true,
        skip: 1,
        sortBy: 'orderPlacedAt',
        sortDirection: 'DESC',
        startDate: moment()
          .subtract(1, 'year')
          .startOf('year')
          .format()
          .toString(),
        endDate: moment().endOf('day').format().toString(),
        filterModel: {
          headDivisionIds: [],
          divisionIds: [],
          cfaIds: [],
          status: [
            OrderStatusEnum.APPROVED,
            OrderStatusEnum.CONFIRMED,
            OrderStatusEnum.WAITING_FOR_CONFIRMATION,
            OrderStatusEnum.APPROVED_BY_CFA,
          ],
          customerIds: [actionDrawer?.customerId],
        },
      },
    });
  };

  const onOpenOrdersDropdown = () => {
    getOrders();
  };

  const onSelectOrder = (order: OrderNumbers) => {
    const selectedOrders = [...invoiceDetails?.orderNumbers];
    selectedOrders?.push({
      ...order,
    });
    onChange(selectedOrders, 'orderNumbers');
  };

  const onUnSelectOrder = (order: OrderNumbers) => {
    const selectedOrders = [...invoiceDetails?.orderNumbers];
    onChange(
      [...selectedOrders?.filter((item) => item?.orderId !== order?.orderId)],
      'orderNumbers'
    );
  };

  const onSearch = (val: string) => {
    if (val?.length !== 0) {
      fetchOrders({
        params: {
          workspaceId: workspaceId,
        },
        body: {
          workspaceId: workspaceId,
          customerId: '',
          pageNo: 1,
          pageSize: 20,
          searchKeyword: val,
          sortBy: 'orderPlacedAt',
          sortDirection: 'DESC',
          includeSummary: true,
          includeInvoice: true,
          includeCustomer: true,
          includeStatus: true,
          includeCFA: true,
          includeDivision: true,
          skip: 1,
          startDate: moment()
            .subtract(1, 'year')
            .startOf('year')
            .format()
            .toString(),
          endDate: moment().endOf('day').format().toString(),
          filterModel: {
            headDivisionIds: [],
            divisionIds: [],
            cfaIds: [],
            status: [
              OrderStatusEnum.APPROVED,
              OrderStatusEnum.CONFIRMED,
              OrderStatusEnum.WAITING_FOR_CONFIRMATION,
              OrderStatusEnum.APPROVED_BY_CFA,
            ],
            customerIds: [actionDrawer?.customerId],
          },
        },
      });
    } else {
      getOrders();
    }
  };

  const isFetching = useMemo(() => {
    return fetchOrdersResponse?.isLoading;
  }, [fetchOrdersResponse]);

  // const disableChecks = useMemo(() => {
  //   return invoiceDetails?.orderNumbers?.length > 3;
  // }, [invoiceDetails]);

  useEffect(() => {
    if (fetchOrdersResponse?.isSuccess) {
      const orders = fetchOrdersResponse?.data?.order?.filter(
        (order) => order?.id !== currentOrder?.id
      );
      setListOptions(
        orders?.map((item) => {
          return {
            refOrderNumber: item?.orderMetaData?.refOrderNumber,
            orderId: item?.id,
            orderDate: item?.documentDate,
            orderValue: item?.totalWithTax,
          };
        })
      );
    }
  }, [fetchOrdersResponse]);

  // useEffect(() => {
  //   console.log("Upload useEffect Res")
  //   // if (!isInvoiceGettingParsed || !isFileLoading) {
  //     setDispatchNoteData({
  //       ...dispatchNoteData,
  //       awbLrDocketNumber: invoiceDetails?.irn,
  //       dispatchDate: invoiceDetails?.deliveryNoteDate,
  //       totalBox: '',
  //       totalWeight: '',
  //       transporterName: invoiceDetails?.SenderPhoneNumber,
  //       vehicleNumber: invoiceDetails?.motorVehicleNo,
  //       driverName: invoiceDetails?.SenderPhoneNumber,
  //       driverPhoneNumber: invoiceDetails?.ShipToPhoneNumber,
  //       city: '',
  //       pincode: '',
  //       fullAddress: '',
  //       customerMaster: false,
  //       deliveryTerms: invoiceDetails?.deliveryNote,
  //       selectedOrder: '',
  //       selectedInvoice: [],
  //     });
  //   // }
  // }, [isInvoiceGettingParsed, isFileLoading]);

  return (
    <div
      style={{
        marginTop: 24,
        marginBottom: 24,
        paddingRight: 12,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        overflow: 'auto',
      }}
    >
      <div
        style={{
          borderRadius: 8,
          border: '1px solid #DCDFE4',
          boxShadow: '0px 0px 4px #0000001A',
          padding: 12,
          backgroundColor: 'white',

          //   boxShadow: '0px 0px 4px #0000001A';
          //   border: '1px solid #DCDFE4';
          //   borderRadius: 8;
          // getBackgroundColor: white;
          // padding:12;
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            overflow: 'auto',
          }}
        >
          <span
            style={{
              ...theme.fontConfig.semiBold,
            }}
            className="comms-font-size-medium"
          >
            Document & Files
          </span>
          {GetString({
            text: 'Upload your dispatch here. Accepted file formats PNG, JPEG & PDF. Maximum file size: 5MB.',
            fontSize: '12px',
          })}
          {errorInput === 'uploadInvoice' && (
            <span
              style={{
                ...theme.fontConfig.regular,
                color: colors.persianRed.color,
                marginTop: 5,
              }}
              className="comms-font-size-regular"
            >
              Please upload an invoice
            </span>
          )}
          {uploadError?.length !== 0 && (
            <span
              style={{
                ...theme.fontConfig.regular,
                color: colors.persianRed.color,
                marginTop: 5,
              }}
              className="comms-font-size-regular"
            >
              {uploadError}
            </span>
          )}
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 8,
              backgroundColor: '#DCF0FB',
              border: '1px dashed #56B6EC',
              borderRadius: 4,
              marginTop: 10,
              marginRight: 10,
              cursor: 'pointer',
              marginBottom: 25,
            }}
            className="invoice-media-preview"
            onClick={() => {
              setOpenFileOption(!openFileOption);
            }}
          >
            <div className="sub-uploadImage-text">
              <img
                src={SHARED_SVGS.UploadIconBlue}
                style={{ margin: 'auto' }}
                width={13}
                height={13}
                alt=""
              />
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: '16px',
                  color: '#32A7E8',
                  marginTop: 10,
                }}
              >
                Upload file
              </span>
            </div>
          </div>

          <div>
            {MediaPreview({
              files: uploadedFiles,
              theme: theme,
              handleRemoveFile: handleRemoveFile,
              isFileLoading: isFileLoading,
              activeSelectOption: activeSelectOption,
              setDispatchNoteData: setDispatchNoteData,
              setInvoiceDetails: setInvoiceDetails,
            })}
          </div>

          {}
        </div>
        <div style={{ position: 'relative' }}>
          {openFileOption && (
            <div
              style={{
                width: 260,
                zIndex: 101,
                backgroundColor: 'white',
                display: 'flex',
                flexDirection: 'column',
                position: 'absolute',
                boxShadow: '0px 0px 4px #0000001A',
                border: '1px solid #DCDFE4',
                borderRadius: 8,
                padding: '8px 0px',
                marginTop: -25,
              }}
              onClick={() => {}}
            >
              {fileOption.map((item, index) => (
                <span
                  key={index}
                  className="dispatch-note-file-option"
                  onClick={() => {
                    setActiveSelectionOption(fileOptionEnumDetails(item));
                    onUpload();
                    setOpenFileOption(false);
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          )}
          <span
            style={{
              marginBottom: 16,
              marginTop: 16,
              ...theme.fontConfig.semiBold,
            }}
            className="comms-font-size-medium"
          >
            Invoice Details
          </span>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              marginTop: 12,
            }}
          >
            {isInvoiceGettingParsed ? (
              <>
                {' '}
                <Skeleton
                  variant="rectangular"
                  sx={{ marginTop: '16px' }}
                  width={490}
                  height={50}
                />
                <Skeleton
                  variant="rectangular"
                  sx={{ marginTop: '16px' }}
                  width={490}
                  height={50}
                />
                <Skeleton
                  variant="rectangular"
                  sx={{ marginTop: '16px' }}
                  width={490}
                  height={50}
                />
                <Skeleton
                  variant="rectangular"
                  sx={{ marginTop: '16px' }}
                  width={490}
                  height={50}
                />
                <Skeleton
                  variant="rectangular"
                  sx={{ marginTop: '16px' }}
                  width={490}
                  height={50}
                />
                <Skeleton
                  variant="rectangular"
                  sx={{ marginTop: '16px' }}
                  width={490}
                  height={120}
                />{' '}
              </>
            ) : (
              <>
                {getString({
                  text: 'Order Numbers',
                  fontSize: '12px',
                  marginTop: '0px',
                })}
                <Autocomplete
                  limitTags={4}
                  multiple
                  id={'orders'}
                  options={isFetching ? [] : listOptions}
                  value={invoiceDetails?.orderNumbers}
                  aria-required
                  clearOnEscape={false}
                  clearIcon={null}
                  onOpen={() => onOpenOrdersDropdown()}
                  onChange={(e, newVal, reason, details) =>
                    details?.option?.orderId !== currentOrder?.id
                      ? onChange(newVal, 'orderNumbers')
                      : {}
                  }
                  style={{
                    flex: 1,

                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                  getOptionLabel={(option: OrderNumbers) =>
                    option?.refOrderNumber
                  }
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      // label="Order Numbers"

                      placeholder="Select Orders"
                      inputProps={{
                        ...params.inputProps,
                        style: {
                          height: 10,
                          padding: '6px',
                          fontSize: 14,
                          fontFamily: 'Segoe-UI',
                          fontWeight: 500,
                          color: `rgb(${9}, ${30}, ${66})`,
                          borderRadius: 8,
                        },
                      }}
                      InputLabelProps={{
                        ...params.InputLabelProps,
                        style: {
                          fontSize: 13,
                        },
                      }}
                      InputProps={{
                        ...params.InputProps,
                        sx: { borderRadius: '8px' },
                      }}
                      onChange={(e) => onSearch(e?.target?.value)}
                      required={
                        actionDrawer?.type === ChatActionType.CREATE_INVOICE ||
                        false
                      }
                    />
                  )}
                  loading={isFetching}
                  renderOption={(props, option: OrderNumbers) => {
                    const isSelected = invoiceDetails?.orderNumbers?.find(
                      (order) => order?.orderId === option?.orderId
                    );
                    return (
                      <li
                        key={props?.id}
                        style={{
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'flex-start',
                          padding: 5,
                          paddingLeft: 15,
                          paddingRight: 15,
                          cursor: 'pointer',
                        }}
                        onClick={() =>
                          isSelected
                            ? onUnSelectOrder(option)
                            : onSelectOrder(option)
                        }
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                          }}
                        >
                          {isSelected ? (
                            <COMMS_SVGS.CheckboxChecked
                              style={{
                                marginRight: 10,
                                color: 'rgb(51, 167, 232)',
                              }}
                            />
                          ) : (
                            <COMMS_SVGS.CheckboxUnchecked
                              style={{
                                opacity: 1,
                                color: 'inherit',
                                marginRight: 10,
                              }}
                            />
                          )}
                          <div
                            style={{ display: 'flex', flexDirection: 'column' }}
                          >
                            <span
                              className="comms-font-size-regular"
                              style={{ ...theme.fontConfig.semiBold }}
                            >
                              {option?.refOrderNumber}
                            </span>
                            <div
                              style={{
                                display: 'flex',
                                ...theme.fontConfig.regular,
                              }}
                              className="comms-font-size-small"
                            >
                              <span style={{ marginRight: 5 }}>{`Date: ${moment(
                                option.orderDate
                              ).format('DD/MM/YYYY')}`}</span>
                              <span>{`Order Value: ${getFormattedAmount(
                                Number(option.orderValue)
                              )}`}</span>
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  }}
                />
                {getString({
                  text: 'Invoice Number*',
                  fontSize: '12px',
                })}
                <TextField
                  className="chat-action-invoice-number-input"
                  // label={'Invoice Number'}
                  variant="outlined"
                  required={true}
                  placeholder="Enter number"
                  name={'invoiceNumber'}
                  value={invoiceDetails?.invoiceNumber}
                  inputProps={{
                    sx: {
                      input: {
                        '&::placeholder': {
                          color: '#BFC0C2',
                          opacity: 1,
                          textTransform: 'capitalize',
                          fontSize: '14px',
                          fontFamily: 'Segoe-UI',
                          fontWeight: '400',
                        },
                      },
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderColor: borderColor || '#626F86', // Default border color
                          borderWidth: '1px',
                          borderRadius: '6px',
                        },
                        '&.Mui-focused fieldset': {
                          borderColor: '#33A7E8', // Border color when focused
                          borderWidth: '1px',
                          borderRadius: '6px',
                        },
                      },
                    },
                    style: {
                      height: 28,
                      padding: '6px 12px',
                      fontSize: 14,
                      fontFamily: 'Segoe-UI',
                      fontWeight: 500,
                      color: `rgb(${9}, ${30}, ${66})`,
                      borderRadius: 8,
                    },
                  }}
                  InputLabelProps={{
                    style: { fontSize: 13, fontFamily: 'Segoe-UI' },
                  }}
                  InputProps={{
                    sx: { borderRadius: '8px' },
                  }}
                  onChange={(e) => onChange(e?.target?.value, 'invoiceNumber')}
                  style={{
                    flex: 1,
                  }}
                  error={errorInput === 'invoiceNumber' || false}
                  helperText={
                    errorInput === 'invoiceNumber' ? 'Required field' : null
                  }
                />
                {getString({
                  text: 'Invoice Amount*',
                  fontSize: '12px',
                })}
                <TextField
                  // label={'Invoice Amount'}
                  variant="outlined"
                  type="number"
                  required={true}
                  placeholder="Enter amount"
                  name={'invoiceAmount'}
                  value={invoiceDetails?.invoiceAmount}
                  inputProps={{
                    style: {
                      height: 28,
                      padding: '6px',
                      fontSize: 14,
                      fontFamily: 'Segoe-UI',
                      fontWeight: 500,
                      color: `rgb(${9}, ${30}, ${66})`,
                      borderRadius: 8,
                    },
                  }}
                  InputLabelProps={{
                    style: { fontSize: 13, fontFamily: 'Segoe-UI' },
                  }}
                  InputProps={{
                    sx: { borderRadius: '8px' },
                    startAdornment: (
                      <InputAdornment position="start">
                        <span style={{ fontSize: '13px' }}>&#8377;</span>
                      </InputAdornment>
                    ),
                  }}
                  onChange={(e) => onChange(e?.target?.value, 'invoiceAmount')}
                  style={{
                    flex: 1,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                  error={errorInput === 'invoiceAmount' || false}
                  helperText={
                    errorInput === 'invoiceAmount' ? 'Required field' : null
                  }
                  disabled={invoiceDetails?.disableAmount}
                />
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  {getString({
                    text: 'Invoice Date*',
                    fontSize: '12px',
                  })}
                  <DatePicker
                    // label={'Invoice Date'}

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
                          errorInput === 'invoiceDate'
                            ? 'Required field'
                            : null,
                      },
                    }}
                    // style={{
                    //   height:40,
                    //   borderRadius:4
                    // }}
                    sx={{
                      marginBottom: '15px',
                      fontSize: '13px',

                      borderRadius: 8,
                      flex: 1,
                      fontFamily: theme.fontConfig.regular.fontFamily,
                      '& .MuiFormLabel-root': {
                        fontSize: 13,
                      },
                      '& .MuiOutlinedInput-root': {
                        height: 42,
                        padding: '6px',
                        fontSize: 14,
                        fontFamily: 'Segoe-UI',
                        fontWeight: 500,
                        color: `rgb(${9}, ${30}, ${66})`,
                        borderRadius: '8px',
                      },
                    }}
                  />
                </LocalizationProvider>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <>
                    {getString({
                      text: 'Due Date*',
                      fontSize: '12px',
                      marginBottom: '6px',
                      marginTop: '0px',
                    })}
                    <DatePicker
                      // label={'Due Date'}
                      value={
                        invoiceDetails?.dueDate
                          ? dayjs(invoiceDetails?.dueDate)
                          : null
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
                        fontSize: '13px',
                        flex: 1,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        '& .MuiFormLabel-root': {
                          fontSize: 13,
                        },
                        '& .MuiOutlinedInput-root': {
                          height: 42,
                          padding: '6px',
                          fontSize: 14,
                          fontFamily: 'Segoe-UI',
                          fontWeight: 500,
                          color: `rgb(${9}, ${30}, ${66})`,
                          borderRadius: '8px',
                        },
                      }}
                    />
                  </>
                </LocalizationProvider>
                {getString({
                  text: 'Note',
                  fontSize: '12px',
                })}
                <TextField
                  id="outlined-multiline-static"
                  variant="outlined"
                  // label="Note"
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
                    sx: { borderRadius: '8px' },
                  }}
                  onChange={(e) => onChange(e?.target?.value, 'note')}
                  style={{
                    flex: 1,

                    fontFamily: theme.fontConfig.regular.fontFamily,
                  }}
                />
              </>
            )}
          </div>
        </div>
      </div>

      {/* <div
        style={{
          display: 'flex',
          width: 130,
          justifyContent: 'space-between',
          marginBottom: 10,
        }}
      >
        <RadioButton
          isSelected={invoiceDetails?.uploadType === 'image'}
          onPress={() => onChange('image', 'uploadType')}
          text="Image"
          size={18}
        />
        <RadioButton
          isSelected={invoiceDetails?.uploadType === 'file'}
          onPress={() => onChange('file', 'uploadType')}
          text="File"
          size={18}
        />
      </div> */}
      <div style={{ marginTop: 16 }}>
        <InvoiceDipatchNoteForm
          invoiceDetails={invoiceDetails}
          dispatchNoteData={dispatchNoteData}
          onChange={onChangeEvent}
          actionStatus={false}
          errorInput={errorInput}
        />
      </div>
    </div>
  );
};

const MediaPreview = ({
  files,
  theme,
  handleRemoveFile,
  isFileLoading,
  activeSelectOption,
  setDispatchNoteData,
  setInvoiceDetails,
}: {
  files: FileUploadOutput[];
  theme: any;
  handleRemoveFile: (index: number) => any;
  isFileLoading: boolean;
  activeSelectOption: string;
  setDispatchNoteData: any;
  setInvoiceDetails: any;
}) => {
  return files?.map((file, index) => {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          borderRadius: 5,
          marginTop: 10,
          marginRight: 10,
        }}
        className="invoice-media-preview"
      >
        <COMMS_SVGS.XCircleIcon
          className="invoice-media-remove"
          onClick={() => {
            handleRemoveFile(index);
            setDispatchNoteData(dispatchNoteInitialState);
            setInvoiceDetails(threadUploadInvoiceintitalProps)
          }}
        />
        {file?.file?.type.startsWith('image') ? (
          <div
            style={{
              backgroundImage: `url(${file?.uri})`,
              height: '100%',
              width: '100%',
              borderRadius: 5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundSize: 'cover',
            }}
          >
            <div style={{ marginTop: -20 }}>
              {isFileLoading && <LoadingSpinner size={'small'} />}
            </div>
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <COMMS_SVGS.FileBlue className="invoice-media-preview-file" />
          </div>
        )}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            padding: 10,
            display: 'flex',
            background: colors.white.color,
            borderTop: '1px solid #BFC0C2',
            borderBottomLeftRadius: 5,
            borderBottomRightRadius: 5,
            alignItems: 'center',
          }}
        >
          <div style={{ paddingRight: 5 }}>
            <COMMS_SVGS.FileBlue />
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span
              className="comms-font-size-regular"
              style={{
                ...theme.fontConfig.medium,
              }}
            >
              {file?.name?.length > 10
                ? file?.name?.substring(0, 13) + '...'
                : file?.name}
            </span>
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                ...theme.fontConfig.regular,
              }}
            >
              <span
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: '10px',
                  color: '#808285',
                }}
              >
                {activeSelectOption ? activeSelectOption : 'Invoice'} •{' '}
                {file?.file?.type ===
                'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
                  ? 'Excel'
                  : file?.file?.type?.replace(/(.*)\//g, '')?.toUpperCase()}
              </span>
            </span>
          </div>
        </div>
      </div>
    );
  });
};
