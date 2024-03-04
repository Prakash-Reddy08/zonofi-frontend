import React from 'react';
import {
  OrderMessage,
  dispatch,
  updateViewOrderDrawerState,
} from '@zonofi/seller-rtk-store';
import { ChatActionType, Theme, getFormattedAmount } from '@zonofi/shared';
import _ from 'lodash';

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
    header: JSX.Element;
    title: string;
    subHeading?: string;
    infoSection1: { key: string; value: string }[];
    infoSection2: { key: string; value: string }[];
    buttons: { text: string; onClick: () => void }[];
  };
} => ({
  addingItems: {
    header: (
      <div className="text" style={theme.fontConfig.regular}>
        New "<span style={theme.fontConfig.semiBold}>Order</span>" has been
        created by{' '}
        <span style={theme.fontConfig.semiBold}>
          {data?.userDetails?.firstName || data?.ownerDetails?.firstName || '-'}
        </span>
        .
      </div>
    ),
    title: '📦New Order:',
    subHeading: `Hooray! A new order has been created by ${
      data?.userDetails?.firstName || data?.ownerDetails?.firstName || '-'
    }`,
    infoSection1: [
      { key: 'Total SKU’s:', value: data?.itemCount?.toString() || '-' },
      {
        key: 'Total Order Value:',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
      {
        key: 'Discount:',
        value: getFormattedAmount(Number(data?.orderSaving) || 0),
      },
      {
        key: 'Tax:',
        value: getFormattedAmount(Number(data?.tax) || 0),
      },
      {
        key: 'Net Order Value:',
        value: getFormattedAmount(
          Number(data?.totalWithTax || data?.orderValue) || 0
        ),
      },
    ],
    infoSection2: [
      { key: 'Order Status:', value: data?.status },
      { key: 'Order Type:', value: `${_.startCase(data?.orderType)} Order` },
    ],
    buttons: getButtons(data?.orderId, data?.inviteId, ['viewOrder']),
  },
  submitted: {
    header: (
      <div className="text" style={theme.fontConfig.regular}>
        Final Estimate
      </div>
    ),
    title: '📋This is your final estimate',
    infoSection1: [
      { key: 'Order Number:', value: data?.refOrderNumber },
      { key: 'Total SKU’s:', value: data?.itemCount?.toString() || '-' },
      {
        key: 'Total Order Value:',
        value: getFormattedAmount(data?.orderValue || 0),
      },
      {
        key: 'Discount:',
        value: getFormattedAmount(Number(data?.orderSaving) || 0),
      },
      {
        key: 'Tax:',
        value: getFormattedAmount(Number(data?.tax) || 0),
      },
      {
        key: 'Net Order Value:',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
    ],
    infoSection2: [
      { key: 'Order Status:', value: data?.status },
      { key: 'Order Type:', value: `${_.startCase(data?.orderType)} Order` },
    ],
    buttons: getButtons(data?.orderId, data?.inviteId, ['viewOrder']),
  },
  approved: {
    header: (
      <div className="text" style={theme.fontConfig.semiBold}>
        You have Approved the Order
      </div>
    ),
    title: '✅Your Order has been Approved by CFA',
    infoSection1: [
      { key: 'Order Number:', value: data?.refOrderNumber },
      { key: 'Total SKU’s:', value: data?.itemCount?.toString() || '-' },
      {
        key: 'Total Order Value:',
        value: getFormattedAmount(data?.orderValue || 0),
      },
      {
        key: 'Discount:',
        value: getFormattedAmount(Number(data?.orderSaving) || 0),
      },
      {
        key: 'Tax:',
        value: getFormattedAmount(Number(data?.tax) || 0),
      },
      {
        key: 'Net Order Value:',
        value: getFormattedAmount(data?.orderValue || 0),
      },
    ],
    infoSection2: [
      { key: 'Order Status:', value: data?.status },
      { key: 'Order Type:', value: `${_.startCase(data?.orderType)} Order` },
    ],
    buttons: getButtons(
      data?.orderId,
      data?.inviteId,
      ['viewOrder', 'createInvoice'],
      onActionButton
    ),
  },
  waitingForCNF: {
    header: (
      <div className="text" style={theme.fontConfig.regular}>
        Order Waiting for Confirmation
      </div>
    ),
    title: 'Your order is approved',
    infoSection1: [
      { key: 'Order Number:', value: data?.refOrderNumber },
      { key: 'Total SKU’s:', value: data?.itemCount?.toString() || '-' },
      {
        key: 'Total Order Value:',
        value: getFormattedAmount(data?.orderValue || 0),
      },
      {
        key: 'Discount:',
        value: getFormattedAmount(Number(data?.orderSaving) || 0),
      },
      {
        key: 'Tax:',
        value: getFormattedAmount(Number(data?.tax) || 0),
      },
      {
        key: 'Net Order Value:',
        value: getFormattedAmount(data?.orderValue || 0),
      },
    ],
    infoSection2: [
      { key: 'Order Status:', value: data?.status },
      { key: 'Order Type:', value: `${_.startCase(data?.orderType)} Order` },
    ],
    buttons: getButtons(
      data?.orderId,
      data?.inviteId,
      ['viewOrder', 'createInvoice'],
      onActionButton
    ),
  },
  confirmed: {
    header: (
      <div className="text" style={theme.fontConfig.regular}>
        "<span style={theme.fontConfig.semiBold}>Order</span>" for{' '}
        <span style={theme.fontConfig.semiBold}>
          {data?.userDetails?.firstName || data?.ownerDetails?.firstName || '-'}
        </span>{' '}
        has been confirmed.
      </div>
    ),
    title: '📦Order Confirmed:',
    infoSection1: [
      { key: 'Order Number:', value: data?.refOrderNumber },
      { key: 'Total SKU’s:', value: data?.itemCount?.toString() || '-' },
      {
        key: 'Total Order Value:',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
      {
        key: 'Discount:',
        value: getFormattedAmount(Number(data?.orderSaving) || 0),
      },
      {
        key: 'Tax:',
        value: getFormattedAmount(Number(data?.tax) || 0),
      },
      {
        key: 'Net Order Value:',
        value: getFormattedAmount(Number(data?.orderValue) || 0),
      },
    ],
    infoSection2: [
      { key: 'Order Status:', value: data?.status },
      { key: 'Order Type:', value: `${_.startCase(data?.orderType)} Order` },
    ],
    buttons: getButtons(
      data?.orderId,
      data?.inviteId,
      ['viewOrder', 'createInvoice'],
      onActionButton
    ),
  },
  billed: {
    header: (
      <div className="text" style={theme.fontConfig.semiBold}>
        You have Invoiced the Order
      </div>
    ),
    title: '🧾Your Order has been Invoiced',
    infoSection1: [
      { key: 'Invoice Number:', value: '-' },
      {
        key: 'Total Invoiced SKU’s:',
        value: data?.itemCount?.toString() || '-',
      },
      {
        key: 'Total Invoiced Value:',
        value: getFormattedAmount(Number(data?.totalWithTax) || 0),
      },
    ],
    infoSection2: [
      { key: 'Order Number:', value: data?.refOrderNumber },
      { key: 'Order Status:', value: data?.status },
      { key: 'Order Type:', value: `${_.startCase(data?.orderType)} Order` },
    ],
    buttons: getButtons(data?.orderId, data?.inviteId, [
      'viewOrder',
      'downloadInvoice',
    ]),
  },
  // payment: {
  //   headerText:
  //     '“<span className="bold">Payment Due</span>” in “<span className="bold">5 days</span>” for the invoice AGRI-2369.',
  //   information: [
  //     { key: 'Order Number:', value: 'AGRI-2369' },
  //     { key: 'SKU Count:', value: '40' },
  //     { key: 'Order Type:', value: 'WhatsApp Order' },
  //     { key: 'Invoice Amount:', value: '₹ 18,000.00' },
  //   ],
  //   buttons: [
  //     { text: 'View Order', onClick: () => {} },
  //     { text: 'Pay Invoice', onClick: () => {} },
  //     { text: 'View Ledger', onClick: () => {} },
  //   ],
  //
  // },
  // query: {
  //   headerText:
  //     '<span className="bold">Aditya Pvt. Ltd.</span> customer has raised a query on ledger.',
  //   information: [
  //     { key: 'Transition ID:', value: 'AGRI002647384' },
  //     { key: 'Debit On:', value: '28 January 2024, 04:55 PM' },
  //     { key: 'Overdue:', value: '₹8,700.00' },
  //     { key: 'Due Since:', value: '23 days' },
  //   ],
  //   buttons: [{ text: 'View Ledger', onClick: () => {} }],
  //
  // },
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
  Object.entries(actionsButtons(id, customerId, onActionButton))
    .filter(([key, _v]) => buttons.includes(key))
    .map(([_k, value]) => value);
