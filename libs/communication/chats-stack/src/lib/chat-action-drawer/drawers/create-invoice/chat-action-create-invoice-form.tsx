import React, {
  ChangeEvent,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import {
  LoadingSpinner,
  MessageType,
  RadioButton,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { Autocomplete, InputAdornment, TextField } from '@mui/material';
import { MediaPreview } from '../../../media-preview';
import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  ListOrderResponse,
  getChatActionDrawer,
  getWorkspaceId,
  useAppSelector,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';

export const ChatActionCreateInvoiceForm: React.FC<{
  invoiceDetails: {
    orderNumbers: any[];
    invoiceNumber: string;
    invoiceAmount: string;
    invoiceDate: string;
    dueDate: string;
    disableAmount: boolean;
    note: string;
    uploadType: 'image' | 'file';
  };
  onChange: (val: string | any[], name: string) => any;
  errorInput: string;
  onUpload: () => any;
  uploadedFiles: any[];
  handleRemoveFile: (index: number) => any;
  areFilesValid: boolean;
}> = ({
  invoiceDetails,
  onChange,
  errorInput,
  onUpload,
  uploadedFiles,
  handleRemoveFile,
  areFilesValid,
}) => {
  const theme = useContext(ThemeContext).theme;

  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const [fetchOrders, fetchOrdersResponse] = useListOrdersMutation();

  const getOrders = () => {
    fetchOrders({
      params: {
        workspaceId: workspaceId,
      },
      body: {
        workspaceId: workspaceId,
        customerId: actionDrawer?.customerId,
        pageNo: 1,
        pageSize: 20,
        sortBy: 'orderPlacedAt',
        sortDirection: 'DESC',
      },
    });
  };

  const onOpenOrdersDropdown = () => {
    getOrders();
  };

  const onSelectOrder = (id) => {
    const selectedOrders = [...invoiceDetails?.orderNumbers];
    selectedOrders?.push({});
    onChange(selectedOrders, 'orderNumbers');
  };

  const onUnSelectOrder = (id) => {
    const selectedOrders = [...invoiceDetails?.orderNumbers];
    onChange(
      selectedOrders?.filter((item) => item?.id === id),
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
          customerId: actionDrawer?.customerId,
          pageNo: 1,
          pageSize: 20,
          searchKeyword: val,
          sortBy: 'orderPlacedAt',
          sortDirection: 'DESC',
        },
      });
    } else {
      getOrders();
    }
  };

  const isFetching = useMemo(
    () => fetchOrdersResponse?.isLoading,
    [fetchOrdersResponse]
  );

  return (
    <div
      style={{
        marginTop: 24,
        marginBottom: 24,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        overflow: 'auto',
      }}
    >
      <span
        style={{
          marginBottom: 16,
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
        }}
      >
        <Autocomplete
          disablePortal
          id={'orders'}
          options={isFetching ? [] : fetchOrdersResponse?.data?.order}
          onOpen={() => onOpenOrdersDropdown()}
          style={{
            flex: 1,
            marginBottom: 15,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              label="Orders Numbers"
              placeholder="Select Orders"
              inputProps={{
                ...params.inputProps,
                style: { fontSize: 13 },
              }}
              InputLabelProps={{
                ...params.InputLabelProps,
                style: {
                  fontSize: 13,
                },
              }}
              InputProps={{
                ...params.InputProps,
                sx: { borderRadius: '10px' },
              }}
              onChange={(e) => onSearch(e?.target?.value)}
            />
          )}
          renderOption={(props, option) => {
            if (isFetching) {
              return <LoadingSpinner size={'small'} />;
            }
            return (
              <div
                key={props?.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: 5,
                  paddingLeft: 10,
                  paddingRight: 10,
                }}
              >
                <div>
                  {invoiceDetails?.orderNumbers?.find(
                    (item) => item?.id === props?.id
                  ) ? (
                    <COMMS_SVGS.CheckboxChecked />
                  ) : (
                    <COMMS_SVGS.CheckboxUnchecked />
                  )}
                </div>
                <span>{option?.orderMetaData?.refOrderNumber}</span>
              </div>
            );
          }}
        />
        <TextField
          className="chat-action-invoice-number-input"
          label={'Invoice Number'}
          variant="outlined"
          placeholder="Enter number"
          name={'invoiceNumber'}
          value={invoiceDetails?.invoiceNumber}
          inputProps={{
            style: { fontSize: 13 },
          }}
          InputLabelProps={{ style: { fontSize: 13 } }}
          InputProps={{
            sx: { borderRadius: '10px' },
          }}
          onChange={(e) => onChange(e?.target?.value, 'invoiceNumber')}
          style={{
            flex: 1,
            marginBottom: 15,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          error={errorInput === 'invoiceNumber' || false}
          helperText={errorInput === 'invoiceNumber' ? 'Required field' : null}
        />
        <TextField
          label={'Invoice Amount'}
          variant="outlined"
          placeholder="Enter amount"
          name={'invoiceAmount'}
          value={invoiceDetails?.invoiceAmount}
          inputProps={{
            style: { fontSize: 13 },
          }}
          InputLabelProps={{ style: { fontSize: 13 } }}
          InputProps={{
            sx: { borderRadius: '10px' },
            startAdornment: (
              <InputAdornment position="start">
                <span style={{ fontSize: '13px' }}>&#8377;</span>
              </InputAdornment>
            ),
          }}
          onChange={(e) => onChange(e?.target?.value, 'invoiceAmount')}
          style={{
            flex: 1,
            marginBottom: 15,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
          error={errorInput === 'invoiceAmount' || false}
          helperText={errorInput === 'invoiceAmount' ? 'Required field' : null}
          disabled={invoiceDetails?.disableAmount}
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
                error: errorInput === 'invoiceDate' || false,
                helperText:
                  errorInput === 'invoiceDate' ? 'Required field' : null,
              },
            }}
            sx={{
              marginBottom: '15px',
              fontSize: '13px',
              flex: 1,
              fontFamily: theme.fontConfig.regular.fontFamily,
              '& .MuiFormLabel-root': {
                fontSize: 13,
              },
              '& .MuiOutlinedInput-root': {
                fontSize: 13,
                borderRadius: '10px', // Set your desired border radius here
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
                error: errorInput === 'dueDate' || false,
                helperText: errorInput === 'dueDate' ? 'Required field' : null,
              },
            }}
            sx={{
              marginBottom: '20px',
              fontSize: '13px',
              flex: 1,
              fontFamily: theme.fontConfig.regular.fontFamily,
              '& .MuiFormLabel-root': {
                fontSize: 13,
              },
              '& .MuiOutlinedInput-root': {
                fontSize: 13,
                borderRadius: '10px', // Set your desired border radius here
              },
            }}
          />
        </LocalizationProvider>
      </div>
      <span
        style={{
          marginBottom: 16,
          ...theme.fontConfig.semiBold,
        }}
        className="comms-font-size-medium"
      >
        Upload Invoice
      </span>
      <div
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
      </div>
      <div
        style={{
          display: 'flex',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            border: '1px dashed #29346280',
            borderRadius: 4,
            background: '#f7f9fd',
            width: 60,
            height: 60,
            marginTop: 10,
            marginRight: 10,
            cursor: 'pointer',
          }}
          onClick={onUpload}
        >
          <img
            src={SHARED_SVGS.UploadIcon}
            style={{ flex: 1 }}
            width={30}
            height={30}
          />
        </div>
        <MediaPreview
          type={MessageType.MEDIA}
          files={uploadedFiles}
          handleRemoveFile={handleRemoveFile}
        />
      </div>
      {errorInput === 'uploadInvoice' && (
        <span
          style={{
            ...theme.fontConfig.regular,
            color: colors.persianRed.color,
            marginTop: 5,
          }}
          className="comms-font-size-small"
        >
          Please upload an invoice
        </span>
      )}
      {!areFilesValid && (
        <span
          style={{
            ...theme.fontConfig.regular,
            color: colors.persianRed.color,
            marginTop: 5,
          }}
          className="comms-font-size-small"
        >
          Invalid File Type
        </span>
      )}
    </div>
  );
};
