import React, { useContext, useEffect, useMemo, useState } from 'react';
import { ChatDrawer } from './chat-drawer';
import {
  ActionDrawer,
  LoadingSpinner,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import {
  LineData,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useGetOrderDetailsMutation,
  useUpdateOrderMutation,
} from '@zonofi/seller-rtk-store';
import { Drawer, TextField } from '@mui/material';
import { ChatActionCreateInvoiceCard } from '../cards/chat-action-create-invoice-card';
import { Avatar } from '../../avatar';

interface ChatActionCreateInvoiceDrawerProps {
  actionDrawer: ActionDrawer;
  onCloseDrawer: () => void;
}

export const ChatActionCreateInvoiceDrawer: React.FC<
  ChatActionCreateInvoiceDrawerProps
> = ({ actionDrawer, onCloseDrawer }) => {
  const theme = useContext(ThemeContext).theme;
  const [listOptions, setListOptions] = useState<LineData[]>([]);
  const [searchKey, setSearchKey] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<LineData[]>([]);
  const [invoiceDrawer, setInvoiceDrawer] = useState(false);
  const [invoiceNumber, setInvoiceNumber] = useState('');
  const currentChannel = useAppSelector(getCurrentChannel);

  const [updateCoNumber, updateCoNumberResponse] = useUpdateOrderMutation();

  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchOrderDetails, fetchOrderDetailsResponse] =
    useGetOrderDetailsMutation();

  const onClosePriceDrawer = () => {
    onCloseDrawer();
  };

  const onOpenInvoiceDrawer = () => {
    setInvoiceDrawer(true);
  };

  const onCloseInvoiceDrawer = () => {
    setInvoiceNumber('');
    setInvoiceDrawer(false);
  };

  const onChange = (value: string) => {
    setInvoiceNumber(value);
  };

  const onCreateInvoiceBtnClick = () => {
    let orderLines = [];
    fetchOrderDetailsResponse?.data?.lines?.forEach((item) => {
      orderLines?.push({
        sku: item?.productVariant?.sku,
        erpOrderNumber: invoiceNumber,
      });
    });
    updateCoNumber({
      body: [
        {
          status: 'Confirmed',
          refOrderNumber:
            fetchOrderDetailsResponse?.data?.refOrderNumber?.toString(),
          orderLine: orderLines,
        },
      ],
      workspaceId: workspaceId,
    });
  };

  const btnDisabled = useMemo(() => {
    return updateCoNumberResponse?.isLoading || invoiceNumber?.length === 0;
  }, [updateCoNumberResponse, invoiceNumber]);

  const btnLoading = useMemo(() => {
    return updateCoNumberResponse?.isLoading;
  }, [updateCoNumberResponse]);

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
      onCloseInvoiceDrawer();
    }
  }, [updateCoNumberResponse]);

  return (
    <>
      <Drawer
        open={actionDrawer?.open}
        onClose={onClosePriceDrawer}
        anchor="right"
        PaperProps={{
          sx: { width: '70%', overflowX: 'hidden', zIndex: 999999 },
        }}
        id="chat-drawer-root"
      >
        <div className="header">
          <div className="title">
            <span className="heading" style={theme.fontConfig.regular}>
              {actionDrawer?.type + ` to`}
            </span>
            <span className="sub-heading" style={theme.fontConfig.semiBold}>
              <Avatar
                size="x_mini"
                title={currentChannel?.channelName}
                id={currentChannel?.id}
                emoji={currentChannel?.emojiId}
              />
              {` ${currentChannel?.channelName}`}
            </span>
          </div>
          <img
            src={SHARED_SVGS.HoverActive}
            onClick={() => onClosePriceDrawer()}
            style={{ cursor: 'pointer' }}
            alt=""
          />
        </div>
        <div className="divider" />
        <div className="contents"></div>
      </Drawer>
      {/* <ChatDrawer
        isOpen={actionDrawer?.open}
        onCloseDrawer={onClosePriceDrawer}
        search={{
          searchKey,
          onSearch: (text) => setSearchKey(text),
          placeholder: 'Search SKU, Product Name',
          suggestions: [],
        }}
        headingText={actionDrawer?.type}
        list={listOptions}
        selectedOptions={listOptions}
        renderItem={(item, isSelected, isReview) => (
          <ChatActionCreateInvoiceCard line={item} />
        )}
        publishMessage={() => {}}
        isLoading={fetchOrderDetailsResponse?.isLoading}
        emptyStateMessage={'No products to list'}
        customBtnText={{
          customSearchViewBtnText: 'Review and Invoice',
          customReviewViewBtnText: 'Next',
        }}
        onClickPublish={onOpenInvoiceDrawer}
      />
      <Drawer
        open={invoiceDrawer}
        onClose={onCloseInvoiceDrawer}
        anchor="bottom"
        PaperProps={{
          sx: {
            overflowX: 'hidden',
            zIndex: 9999999,
          },
        }}
        id="chat-drawer-invoice"
      >
        <div className="chat-drawer-invoice">
          <div className="invoice-drawer-header">
            <div className="invoice-drawer-title">
              <span
                className="invoice-drawer-heading"
                style={theme.fontConfig.semiBold}
              >
                Invoice Details
              </span>
              <span
                className="sub-heading"
                style={theme.fontConfig.regular}
              ></span>
            </div>
            <img
              src={SHARED_SVGS.HoverActive}
              onClick={onCloseInvoiceDrawer}
              style={{ cursor: 'pointer' }}
              alt=""
            />
          </div>
          <div className="invoice-drawer-body">
            <TextField
              variant="outlined"
              label="Invoice Number"
              placeholder="Enter number"
              value={invoiceNumber}
              inputProps={{
                style: { fontSize: 13 },
              }}
              InputLabelProps={{ style: { fontSize: 13 } }}
              InputProps={{
                sx: { borderRadius: '10px' },
              }}
              onChange={(e) => onChange(e?.target?.value)}
              style={{
                flex: 1,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            />
          </div>
          <div className="invoice-drawer-footer">
            <button onClick={onCreateInvoiceBtnClick} disabled={btnDisabled}>
              {btnLoading ? (
                <LoadingSpinner size={16} color={colors.white.color} />
              ) : (
                `Invoice ${listOptions?.length} products`
              )}
            </button>
          </div>
        </div>
      </Drawer> */}
    </>
  );
};
