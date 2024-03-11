import React, { useContext, useEffect, useState } from 'react';
import {
  ChatActionType,
  ErrorVariants,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import {
  ItemList,
  LineData,
  dispatch,
  getChatActionDrawer,
  getCurrentChannel,
  getWorkspaceId,
  showToast,
  updateChatActionDrawer,
  useAppSelector,
  useCreateInvoiceMutation,
  useGetOrderDetailsMutation,
} from '@zonofi/seller-rtk-store';
import { Drawer, Skeleton } from '@mui/material';
import { Avatar } from '../../../avatar';
import { ChatActionCardSkeleton } from '../../cards/chat-action-card-skeleton';
import { ChatActionCreateInvoiceForm } from './chat-action-create-invoice-form';
import { ChatActionCreateInvoiceEdit } from './chat-action-create-invoice-edit';
import { COMMS_SVGS } from '@zonofi/communication-components';

export const ChatActionCreateInvoiceDrawer: React.FC = () => {
  const theme = useContext(ThemeContext).theme;
  const [view, setView] = useState<'default' | 'editLines'>('default');
  const [errorInput, setErrorInput] = useState('');
  const [listOptions, setListOptions] = useState<LineData[]>([]);
  const [invoiceDetails, setInvoiceDetails] = useState({
    invoiceNumber: '',
    invoiceAmount: '',
    invoiceDate: '',
    dueDate: '',
    disableAmount: false,
    uploadType: 'image',
  });

  const currentChannel = useAppSelector(getCurrentChannel);

  const [createInvoice, createInvoiceResponse] = useCreateInvoiceMutation();

  const workspaceId = useAppSelector(getWorkspaceId);
  const actionDrawer = useAppSelector(getChatActionDrawer);

  const [fetchOrderDetails, fetchOrderDetailsResponse] =
    useGetOrderDetailsMutation();

  const onChangeInvoiceQty = (orderId: number, newQty: number) => {
    setListOptions(() => {
      return listOptions?.map((orderLine) => {
        if (orderLine?.id === orderId) {
          return {
            ...orderLine,
            invoiceLineSummary: {
              ...orderLine?.invoiceLineSummary,
              totalQty: newQty,
              totalAmount: (
                newQty * Number(orderLine?.unitPriceWithTax)
              )?.toString(),
            },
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

  const validateForm = () => {
    let isValid = true;
    for (let i = 0; i < Object.keys(invoiceDetails)?.length; i++) {
      const key = Object.keys(invoiceDetails)[i];
      if (invoiceDetails[key]?.length === 0) {
        isValid = false;
        setErrorInput(key);
        break;
      }
    }
    return isValid;
  };

  const onCreateInvoiceBtnClick = () => {
    const isValid = validateForm();
    if (!isValid) {
      return;
    }
    if (invoiceDetails?.disableAmount) {
      const itemList: ItemList[] = [];
      listOptions?.forEach((line) => {
        if (line?.quantity !== line?.invoiceLineSummary?.totalQty) {
          itemList?.push({
            sku: line?.productVariant?.sku,
            Qty: line?.invoiceLineSummary?.totalQty,
            UnitPrice: Number(line?.unitPrice),
          });
        }
      });
      createInvoice({
        workspaceId: workspaceId,
        invoiceAmount: Number(invoiceDetails?.invoiceAmount),
        invoiceDate: invoiceDetails?.invoiceDate,
        dueDate: invoiceDetails?.dueDate,
        docNumber: invoiceDetails?.invoiceNumber,
        inviteId: actionDrawer?.customerId,
        orderIds: [fetchOrderDetailsResponse?.data?.id],
        itemList: itemList,
      });
    } else {
      createInvoice({
        workspaceId: workspaceId,
        invoiceAmount: Number(invoiceDetails?.invoiceAmount),
        invoiceDate: invoiceDetails?.invoiceDate,
        dueDate: invoiceDetails?.dueDate,
        docNumber: invoiceDetails?.invoiceNumber,
        inviteId: actionDrawer?.customerId,
        orderIds: [fetchOrderDetailsResponse?.data?.id],
      });
    }
  };

  useEffect(() => {
    if (actionDrawer?.orderId && actionDrawer?.customerId) {
      fetchOrderDetails({
        orderId: Number(actionDrawer?.orderId),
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
      setListOptions(() => {
        return fetchOrderDetailsResponse?.data?.lines?.map((line) => {
          if (line?.quantity) {
            return {
              ...line,
              invoiceLineSummary: {
                ...line?.invoiceLineSummary,
                totalQty: line?.quantity,
                totalAmount: (
                  line?.quantity * Number(line?.unitPriceWithTax)
                )?.toString(),
              },
            };
          }
          return line;
        });
      });
    }
  }, [fetchOrderDetailsResponse]);

  useEffect(() => {
    if (invoiceDetails?.disableAmount) {
      let totalAmount = 0;
      listOptions?.forEach((line) => {
        totalAmount += Number(line?.invoiceLineSummary?.totalAmount);
      });
      setInvoiceDetails({
        ...invoiceDetails,
        invoiceAmount: totalAmount?.toFixed(2),
      });
    }
  }, [listOptions]);

  useEffect(() => {
    if (createInvoiceResponse?.isSuccess) {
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
      onClose={onClosePriceDrawer}
      anchor="right"
      PaperProps={{
        sx: {
          width: view === 'default' ? '30%' : '65%',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
      id="chat-drawer-root"
    >
      <div className="chat-drawer-main">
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
                {view === 'default' && (
                  <span
                    style={theme.fontConfig.semiBold}
                    onClick={() => setView('editLines')}
                    className="action-button-custom comms-font-size-regular"
                  >
                    Edit Lines & Create
                  </span>
                )}
                <button
                  style={theme.fontConfig.semiBold}
                  onClick={onCreateInvoiceBtnClick}
                  className="comms-font-size-regular"
                  disabled={createInvoiceResponse?.isLoading}
                >
                  {createInvoiceResponse?.isLoading
                    ? 'Please wait...'
                    : 'Create Invoice'}
                </button>
              </div>
            </div>
          )}
      </div>
    </Drawer>
  );
};
