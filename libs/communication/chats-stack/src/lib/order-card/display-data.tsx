/* eslint-disable jsx-a11y/accessible-emoji */
import React from 'react';
import {
  OrderMessage,
  dispatch,
  updateViewOrderDrawerState,
} from '@zonofi/seller-rtk-store';
import { ChatActionType, Theme, getFormattedAmount } from '@zonofi/shared';

export const displayData = (
  theme: Theme,
  data: OrderMessage,
  onActionButton?: (
    type: ChatActionType,
    orderId: number,
    customerId: string
  ) => void
): {
  [key: string]: {
    header: string;
    title: string;
    subHeading?: JSX.Element;
    infoSection1: { key: string; value: string }[];
    buttons: { text: string; onClick: () => void }[];
  };
} => ({
  addingItems: {
    header: 'New “Order” has been created',
    title: '🛒 New Order Created 🎉',
    subHeading: (
      <div className="text" style={theme.fontConfig.regular}>
        Namaste, We have received your order. Feel free to review and edit or
        confirm the order.
      </div>
    ),
    infoSection1: [
      { key: '📦 Total SKU’s: ', value: data?.itemCount?.toString() || '-' },
      {
        key: '💰 Total Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
      {
        key: '💸 Discount: ',
        value: getFormattedAmount(Number(data?.orderSaving) || 0),
      },
      {
        key: '🧾 Tax: ',
        value: getFormattedAmount(Number(data?.tax) || 0),
      },
      {
        key: '💳 Net Order Value: ',
        value: getFormattedAmount(
          Number(data?.totalWithTax || data?.orderValue) || 0
        ),
      },
    ],
    buttons: getButtons(data?.orderId, data?.inviteId, ['viewOrder']),
  },
  submitted: {
    header: 'Final Estimate',
    title: '📋 Final Order Estimate',
    subHeading: (
      <div className="text" style={theme.fontConfig.regular}>
        Your{' '}
        <span style={theme.fontConfig.semiBold}>
          Order 🛍️ {data?.refOrderNumber}
        </span>{' '}
        is confirmed, and now it is being processed 🔄
      </div>
    ),
    infoSection1: [
      { key: '📦 Total SKU’s: ', value: data?.itemCount?.toString() || '-' },
      {
        key: '💰 Total Order Value: ',
        value: getFormattedAmount(data?.orderValue || 0),
      },
      {
        key: '💸 Discount: ',
        value: getFormattedAmount(Number(data?.orderSaving) || 0),
      },
      {
        key: '🧾 Tax: ',
        value: getFormattedAmount(Number(data?.tax) || 0),
      },
      {
        key: '💳 Net Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
    ],
    buttons: getButtons(data?.orderId, data?.inviteId, ['viewOrder']),
  },
  approved: {
    header: 'You have Approved the Order',
    title: '✅ Order Approved',
    subHeading: (
      <div className="text" style={theme.fontConfig.regular}>
        You have approved the{' '}
        <span style={theme.fontConfig.semiBold}>
          Order 🛍️ {data?.refOrderNumber}
        </span>
        , and now you can invoice the order.
      </div>
    ),
    infoSection1: [
      { key: '📦 Total SKU’s: ', value: data?.itemCount?.toString() || '-' },
      {
        key: '💰 Total Order Value: ',
        value: getFormattedAmount(data?.orderValue || 0),
      },
      {
        key: '💸 Discount: ',
        value: getFormattedAmount(Number(data?.orderSaving) || 0),
      },
      {
        key: '🧾 Tax: ',
        value: getFormattedAmount(Number(data?.tax) || 0),
      },
      {
        key: '💳 Net Order Value: ',
        value: getFormattedAmount(data?.orderValue || 0),
      },
    ],
    buttons: getButtons(
      data?.orderId,
      data?.inviteId,
      ['createInvoice', 'viewOrder'],
      onActionButton
    ),
  },
  waitingForCNF: {
    header: 'Your order is waiting for confirmation',
    title: 'Order Waiting for Confirmation',
    infoSection1: [
      { key: '📦 Total SKU’s: ', value: data?.itemCount?.toString() || '-' },
      {
        key: '💰 Total Order Value: ',
        value: getFormattedAmount(data?.orderValue || 0),
      },
      {
        key: '💸 Discount: ',
        value: getFormattedAmount(Number(data?.orderSaving) || 0),
      },
      {
        key: '🧾 Tax: ',
        value: getFormattedAmount(Number(data?.tax) || 0),
      },
      {
        key: '💳 Net Order Value: ',
        value: getFormattedAmount(data?.orderValue || 0),
      },
    ],
    buttons: getButtons(
      data?.orderId,
      data?.inviteId,
      ['createInvoice', 'viewOrder'],
      onActionButton
    ),
  },
  confirmed: {
    header: 'Your order is confirmed',
    title: '✅ Order Confirmed',
    infoSection1: [
      { key: '📦 Total SKU’s: ', value: data?.itemCount?.toString() || '-' },
      {
        key: '💰 Total Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
      {
        key: '💸 Discount: ',
        value: getFormattedAmount(Number(data?.orderSaving) || 0),
      },
      {
        key: '🧾 Tax: ',
        value: getFormattedAmount(Number(data?.tax) || 0),
      },
      {
        key: '💳 Net Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
    ],
    buttons: getButtons(
      data?.orderId,
      data?.inviteId,
      ['createInvoice', 'viewOrder'],
      onActionButton
    ),
  },
  billed: {
    header: 'You have Invoiced the Order',
    title: '💵 Order Billed',
    subHeading: (
      <div className="text" style={theme.fontConfig.regular}>
        📄 New <span style={theme.fontConfig.semiBold}>Invoice {'-'}</span> for
        <span style={theme.fontConfig.semiBold}>
          Order {data?.refOrderNumber}
        </span>
        , has been generated 🎉
      </div>
    ),
    infoSection1: [
      {
        key: '💸 Total Invoiced Value: ',
        value: getFormattedAmount(Number(data?.totalWithTax) || 0),
      },

      {
        key: '📄 Total Invoiced SKU’s: ',
        value: data?.itemCount?.toString() || '-',
      },
      {
        key: '💰 Net Order Value: ',
        value: getFormattedAmount(Number(data?.totalWithTax) || 0),
      },
      {
        key: '🗓️ Invoice Due Date: ',
        value: '-',
      },
    ],
    buttons: getButtons(data?.orderId, data?.inviteId, [
      'viewOrder',
      'downloadInvoice',
    ]),
  },
});

const actionsButtons = (
  id: number,
  customerId: string,
  onActionButton?: (
    type: ChatActionType,
    orderId: number,
    customerId: string
  ) => void
): { [key: string]: { text: string; onClick: () => void } } => ({
  viewOrder: {
    text: 'View Order',
    onClick: () => {
      dispatch(
        updateViewOrderDrawerState({
          state: true,
          orderId: id,
          customerId: customerId,
        })
      );
    },
  },
  downloadInvoice: { text: 'Download Invoice', onClick: () => {} },
  createInvoice: {
    text: 'Create Invoice',
    onClick: () =>
      onActionButton(ChatActionType.CREATE_INVOICE, id, customerId),
  },
});

const getButtons = (
  id: number,
  customerId: string,
  buttons: string[],
  onActionButton?: (
    type: ChatActionType,
    orderId: number,
    customerId: string
  ) => void
) =>
  buttons.map(
    (buttonKey) => actionsButtons(id, customerId, onActionButton)[buttonKey]
  );
