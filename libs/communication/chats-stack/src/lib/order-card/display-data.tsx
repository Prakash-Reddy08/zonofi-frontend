/* eslint-disable jsx-a11y/accessible-emoji */
import React from 'react';
import { OrderMessage } from '@zonofi/seller-rtk-store';
import { ChatActionType, Theme, getFormattedAmount } from '@zonofi/shared';
import { orderCardImg } from './png';
import { isEmpty } from 'lodash';
import { loggedInUserType } from '@zonofi/seller-utilities';

export const displayData = (
  theme: Theme,
  data: OrderMessage,
  onActionButton: (type: ChatActionType) => void,
  loggedInUserType: loggedInUserType
): {
  [key: string]: {
    header: string;
    title: string;
    subHeading?: JSX.Element;
    image?: string;
    infoSection1: { key: string; value: string }[];
    buttons: { text: string; onClick: () => void }[];
  };
} => ({
  addingItems: {
    header: 'New “Order” has been created',
    title: '🛒 New Order Created 🎉',
    image: orderCardImg.orderCreated,
    subHeading: (
      <div className="text" style={theme.fontConfig.regular}>
        Namaste, We have received your order. Please review and edit or confirm
        the order.
      </div>
    ),
    infoSection1: [
      {
        key: '🛍️Order Id: ',
        value: data?.refOrderNumber || '',
      },
      { key: '📦 Total SKU’s: ', value: data?.itemCount?.toString() || '-' },
      {
        key: '💰 Total Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue)),
      },
      ...(Number(data?.orderSaving)
        ? [
            {
              key: '💸 Discount: ',
              value: getFormattedAmount(Number(data?.orderSaving) || 0),
            },
          ]
        : []),
      ...(Number(data?.tax)
        ? [
            {
              key: '🧾 Tax: ',
              value: getFormattedAmount(Number(data?.tax) || 0),
            },
          ]
        : []),
      {
        key: '💳 Net Order Value: ',
        value: getFormattedAmount(
          Number(data?.totalWithTax || data?.orderValue) || 0
        ),
      },
    ],
    buttons: getButtons(['viewOrder'], onActionButton),
  },
  submitted: {
    header: 'Final Estimate',
    title: '📋 Order Estimate',
    image: orderCardImg.orderSubmitted,
    subHeading: (
      <div className="text" style={theme.fontConfig.regular}>
        Thanks for your confirmation! Your order estimate is
      </div>
    ),
    infoSection1: [
      {
        key: '🛍️ Order Id: ',
        value: data?.refOrderNumber || '',
      },

      { key: '📦 Total SKU’s: ', value: data?.itemCount?.toString() || '-' },
      {
        key: '💰 Total Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
      ...(Number(data?.orderSaving)
        ? [
            {
              key: '💸 Discount: ',
              value: getFormattedAmount(Number(data?.orderSaving) || 0),
            },
          ]
        : []),
      ...(Number(data?.tax)
        ? [
            {
              key: '🧾 Tax: ',
              value: getFormattedAmount(Number(data?.tax) || 0),
            },
          ]
        : []),
      {
        key: '💳 Net Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
    ],
    buttons: getButtons(['viewOrder'], onActionButton),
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
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
      ...(Number(data?.orderSaving)
        ? [
            {
              key: '💸 Discount: ',
              value: getFormattedAmount(Number(data?.orderSaving) || 0),
            },
          ]
        : []),
      ...(Number(data?.tax)
        ? [
            {
              key: '🧾 Tax: ',
              value: getFormattedAmount(Number(data?.tax) || 0),
            },
          ]
        : []),
      {
        key: '💳 Net Order Value: ',
        value: getFormattedAmount(data?.orderValue || 0),
      },
    ],
    buttons: getButtons(
      loggedInUserType === 'cfa'
        ? ['createInvoice', 'viewOrder']
        : ['viewOrder'],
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
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
      ...(Number(data?.orderSaving)
        ? [
            {
              key: '💸 Discount: ',
              value: getFormattedAmount(Number(data?.orderSaving) || 0),
            },
          ]
        : []),
      ...(Number(data?.tax)
        ? [
            {
              key: '🧾 Tax: ',
              value: getFormattedAmount(Number(data?.tax) || 0),
            },
          ]
        : []),
      {
        key: '💳 Net Order Value: ',
        value: getFormattedAmount(data?.orderValue || 0),
      },
    ],
    buttons: getButtons(
      loggedInUserType === 'cfa'
        ? ['createInvoice', 'viewOrder']
        : ['viewOrder'],
      onActionButton
    ),
  },
  confirmed: {
    header: 'Your order is confirmed',
    title: '✅ Final Order Estimate',
    image: orderCardImg.orderConfirmed,
    infoSection1: [
      {
        key: '🛍️ Order Id: ',
        value: data?.refOrderNumber || '',
      },
      { key: '📦 Total SKU’s: ', value: data?.itemCount?.toString() || '-' },
      {
        key: '💰 Total Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
      ...(Number(data?.orderSaving)
        ? [
            {
              key: '💸 Discount: ',
              value: getFormattedAmount(Number(data?.orderSaving) || 0),
            },
          ]
        : []),
      ...(Number(data?.tax)
        ? [
            {
              key: '🧾 Tax: ',
              value: getFormattedAmount(Number(data?.tax) || 0),
            },
          ]
        : []),
      {
        key: '💳 Net Order Value: ',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
    ],
    buttons: getButtons(
      loggedInUserType === 'cfa'
        ? ['createInvoice', 'viewOrder']
        : ['viewOrder'],
      onActionButton
    ),
  },
  billed: {
    header: 'You have Invoiced the Order',
    title: '💵 Invoice Details',
    image: orderCardImg.invoiceCreated,
    subHeading: (
      <div className="text" style={theme.fontConfig.regular}>
        A new invoice has been raised for you!
      </div>
    ),
    infoSection1: [
      { key: '📄 Invoice No. : ', value: '-' },
      {
        key: '💸 Total Invoiced Value: ',
        value: getFormattedAmount(Number(data?.totalWithTax) || 0),
      },
      {
        key: '🗓️ Invoice Date: ',
        value: '-',
      },
      { key: '⏰ Due Date: ', value: '-' },
      // {
      //   key: 'Total Invoiced SKU’s: ',
      //   value: data?.itemCount?.toString() || '-',
      // },
    ],
    buttons: getButtons(['viewOrder', 'downloadInvoice'], onActionButton),
  },
});

const actionsButtons = (
  onActionButton?: (type: ChatActionType | 'downloadInvoice') => void
): { [key: string]: { text: string; onClick: () => void } } => ({
  viewOrder: {
    text: 'View Order',
    onClick: () => onActionButton(ChatActionType.VIEW_ORDER),
  },
  downloadInvoice: {
    text: 'Download Invoice',
    onClick: () => onActionButton(ChatActionType.DOWNLOAD_INVOICE),
  },
  createInvoice: {
    text: 'Create Invoice',
    onClick: () => onActionButton(ChatActionType.CREATE_INVOICE),
  },
});

const getButtons = (
  buttons: string[],
  onActionButton: (type: ChatActionType) => void
) => buttons.map((buttonKey) => actionsButtons(onActionButton)[buttonKey]);
