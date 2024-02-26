import React, { useContext, useEffect, useState } from 'react';
import { ChatActionType, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import {
  LineData,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getWorkspaceId,
  updateChatActionDrawer,
  useAppSelector,
  useCreateInvoiceMutation,
  useGetOrderDetailsMutation,
  useUpdateOrderMutation,
} from '@zonofi/seller-rtk-store';
import { Drawer, InputAdornment, Skeleton, TextField } from '@mui/material';
import { Avatar } from '../../avatar';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import { ChatActionCardSkeleton } from '../cards/chat-action-card-skeleton';

export const ChatActionCreateInvoiceDrawer: React.FC<any> = ({}) => {
  const theme = useContext(ThemeContext).theme;
  const [listOptions, setListOptions] = useState<LineData[]>([]);
  const [searchKey, setSearchKey] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<LineData[]>([]);
  const [invoiceDrawer, setInvoiceDrawer] = useState(false);
  const [invoiceDetails, setInvoiceDetails] = useState({
    invoiceNumber: '',
    invoiceAmount: '',
    invoiceDate: '',
    dueDate: '',
  });

  const currentChannel = useAppSelector(getCurrentChannel);

  const [updateCoNumber, updateCoNumberResponse] = useUpdateOrderMutation();
  const [createInvoice, createInvoiceResponse] = useCreateInvoiceMutation();

  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const [fetchOrderDetails, fetchOrderDetailsResponse] =
    useGetOrderDetailsMutation();

  const onClosePriceDrawer = () => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.SEND_PRICES,
        suggestions: [],
        orderId: null,
        customerId: '',
        timetoken: '',
      })
    );
  };

  const onChange = (val: string, name: string) => {
    setInvoiceDetails((prevState) => {
      return { ...prevState, [name]: val };
    });
  };

  const onCreateInvoiceBtnClick = () => {
    updateCoNumber({
      body: [
        {
          status: 'Confirmed',
          refOrderNumber:
            fetchOrderDetailsResponse?.data?.refOrderNumber?.toString(),
          // orderLine: fetchOrderDetailsResponse?.data?.lines?.map((item) => {
          //   return {
          //     sku: item?.productVariant?.sku,
          //     erpOrderNumber: invoiceDetails?.invoiceNumber,
          //   };
          // }),
        },
      ],
      workspaceId: workspaceId,
    });
  };

  useEffect(() => {
    if (actionDrawer?.orderId && actionDrawer?.customerId) {
      fetchOrderDetails({
        orderId: actionDrawer?.orderId,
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
    }
  }, [fetchOrderDetailsResponse]);

  useEffect(() => {
    if (updateCoNumberResponse?.isSuccess) {
      createInvoice({
        workspaceId: workspaceId,
        invoiceAmount: Number(invoiceDetails?.invoiceAmount),
        invoiceDate: invoiceDetails?.invoiceDate,
        dueDate: invoiceDetails?.dueDate,
        docNumber: invoiceDetails?.invoiceNumber,
        referenceInvoiceNumber: '',
      });
    }
  }, [updateCoNumberResponse]);

  return (
    <>
      <Drawer
        open={actionDrawer?.open}
        onClose={onClosePriceDrawer}
        anchor="right"
        PaperProps={{
          sx: { width: '25%', overflowX: 'hidden', zIndex: 999999 },
        }}
        id="chat-drawer-root"
      >
        <div className="header">
          <div className="title">
            {fetchOrderDetailsResponse?.isLoading ? (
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
                <span className="sub-heading" style={theme.fontConfig.semiBold}>
                  {fetchOrderDetailsResponse?.data?.refOrderNumber}
                  {` of `}
                  <Avatar
                    size="x_mini"
                    title={currentChannel?.channelName}
                    id={currentChannel?.id}
                    emoji={currentChannel?.emojiId}
                  />
                  {` ${currentChannel?.channelName}`}
                </span>
              </>
            )}
          </div>
          <img
            src={SHARED_SVGS.HoverActive}
            onClick={() => onClosePriceDrawer()}
            style={{ cursor: 'pointer' }}
            alt=""
          />
        </div>
        <div className="divider" />
        {fetchOrderDetailsResponse?.isLoading ? (
          <div style={{ padding: 24 }}>
            <ChatActionCardSkeleton />
          </div>
        ) : (
          <div className="contents">
            <div
              style={{
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'stretch',
              }}
            >
              <span
                style={{
                  marginBottom: 16,
                  ...theme.fontConfig.semiBold,
                }}
              >
                Invoice Details
              </span>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <TextField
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
                      invoiceDetails?.dueDate
                        ? dayjs(invoiceDetails?.dueDate)
                        : null
                    }
                    format="DD/MM/YYYY"
                    onChange={(e: any) => {
                      onChange(e, 'dueDate');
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
              </div>
            </div>
            <div className="action-footer">
              <div className="action-bar">
                <span
                  style={theme.fontConfig.semiBold}
                  onClick={() => {}}
                  className="action-button-custom"
                >
                  Edit Lines & Create
                </span>
                <button
                  style={theme.fontConfig.semiBold}
                  onClick={onCreateInvoiceBtnClick}
                >
                  Create Invoice
                </button>
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </>
  );
};
