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
import { Drawer, Skeleton } from '@mui/material';
import { Avatar } from '../../../avatar';
import { ChatActionCardSkeleton } from '../../cards/chat-action-card-skeleton';
import { ChatActionCreateInvoiceForm } from './chat-action-create-invoice-form';
import { ChatActionCreateInvoiceEdit } from './chat-action-create-invoice-edit';

export const ChatActionCreateInvoiceDrawer: React.FC<any> = ({}) => {
  const theme = useContext(ThemeContext).theme;
  const [view, setView] = useState<'default' | 'editLines'>('default');
  const [errorInput, setErrorInput] = useState('');
  const [listOptions, setListOptions] = useState<LineData[]>([]);
  const [searchKey, setSearchKey] = useState<string>('');
  const [invoiceDrawer, setInvoiceDrawer] = useState(false);
  const [invoiceDetails, setInvoiceDetails] = useState({
    invoiceNumber: '',
    invoiceAmount: '',
    invoiceDate: '',
    dueDate: '',
    disableAmount: false,
    uploadType: 'image',
  });

  const currentChannel = useAppSelector(getCurrentChannel);

  const [updateCoNumber, updateCoNumberResponse] = useUpdateOrderMutation();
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
      let key = Object.keys(invoiceDetails)[i];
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
      let itemList = [];
      listOptions?.forEach((line) => {
        if (line?.quantity !== line?.invoiceLineSummary?.totalQty) {
          itemList?.push({
            sku: line?.productVariant?.sku,
            Qty: line?.invoiceLineSummary?.totalQty,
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
        // itemList: itemList,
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
    // updateCoNumber({
    //   body: [
    //     {
    //       status: 'Confirmed',
    //       refOrderNumber:
    //         fetchOrderDetailsResponse?.data?.refOrderNumber?.toString(),
    //       orderLine: fetchOrderDetailsResponse?.data?.lines?.map((item) => {
    //         return {
    //           sku: item?.productVariant?.sku,
    //           erpOrderNumber: fetchOrderDetailsResponse?.data?.id?.toString(),
    //         };
    //       }),
    //     },
    //   ],
    //   workspaceId: workspaceId,
    // });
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

  // useEffect(() => {
  //   if (updateCoNumberResponse?.isSuccess) {
  //     if (invoiceDetails?.disableAmount) {
  //       let itemList = [];
  //       listOptions?.forEach((line) => {
  //         if (line?.quantity !== line?.invoiceLineSummary?.totalQty) {
  //           itemList?.push({
  //             sku: line?.productVariant?.sku,
  //             Qty: line?.invoiceLineSummary?.totalQty,
  //           });
  //         }
  //       });
  //       createInvoice({
  //         workspaceId: workspaceId,
  //         invoiceAmount: Number(invoiceDetails?.invoiceAmount),
  //         invoiceDate: invoiceDetails?.invoiceDate,
  //         dueDate: invoiceDetails?.dueDate,
  //         docNumber: invoiceDetails?.invoiceNumber,
  //         inviteId: actionDrawer?.customerId,
  //         orderId: fetchOrderDetailsResponse?.data?.id,
  //         itemList: itemList,
  //       });
  //     } else {
  //       createInvoice({
  //         workspaceId: workspaceId,
  //         invoiceAmount: Number(invoiceDetails?.invoiceAmount),
  //         invoiceDate: invoiceDetails?.invoiceDate,
  //         dueDate: invoiceDetails?.dueDate,
  //         docNumber: invoiceDetails?.invoiceNumber,
  //         inviteId: actionDrawer?.customerId,
  //         orderId: fetchOrderDetailsResponse?.data?.id,
  //       });
  //     }
  //   }
  // }, [updateCoNumberResponse]);

  useEffect(() => {
    if (invoiceDetails?.disableAmount) {
      let totalAmount = 0;
      listOptions?.forEach((line) => {
        totalAmount += Number(line?.invoiceLineSummary?.totalAmount);
      });
      setInvoiceDetails({
        ...invoiceDetails,
        invoiceAmount: totalAmount?.toString(),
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
    }
  }, [createInvoiceResponse]);

  console.log('listOptions: ', listOptions);

  return (
    <>
      <Drawer
        open={actionDrawer?.open}
        onClose={onClosePriceDrawer}
        anchor="right"
        PaperProps={{
          sx: {
            width: view === 'default' ? '25%' : '80%',
            overflowX: 'hidden',
            zIndex: 999999,
          },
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
          <div className="contents">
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
            <div className="action-footer">
              <div className="action-bar">
                {view === 'default' && (
                  <span
                    style={theme.fontConfig.semiBold}
                    onClick={() => setView('editLines')}
                    className="action-button-custom"
                  >
                    Edit Lines & Create
                  </span>
                )}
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
