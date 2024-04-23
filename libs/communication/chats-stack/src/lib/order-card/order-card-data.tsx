/* eslint-disable jsx-a11y/accessible-emoji */
import React, { useMemo } from 'react';
import {
  InvoiceMessage,
  OrderMessage,
  getSelectedPrincipalAccount,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChatActionType, Theme, getFormattedAmount } from '@zonofi/shared';
import { orderCardImg } from './png';
import { loggedInUserType } from '@zonofi/seller-utilities';
import moment from 'moment';

interface OrderCardDataProps {
  title?: string;
  subTitle?: string;
  subHeading?: JSX.Element;
  image?: string;
  infoSection1?: { key: string; value: string }[];
  footerText?: string;
  buttons?: {
    id: string;
    text: string;
    onClick: () => void;
    color?: string;
    isLoading?: boolean;
  }[];
}

export const OrderCardData = (
  theme: Theme,
  data: OrderMessage | InvoiceMessage,
  onActionButton: (type: ChatActionType) => void,
  loggedInUserType: loggedInUserType,
  buttonIsLoading: {
    [key: string]: boolean;
  }
): Record<string, OrderCardDataProps> => {
  const order = data as OrderMessage;
  const invoice = data as InvoiceMessage;

  const str = order.text;
  // Split the string into an array using "/n" as the delimiter
  const parts = str?.split('/n');
  const orderLines = order?.orderLines;

  const workspace = useAppSelector(getWorkspace);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const sellerName = useMemo(() => {
    if (
      loggedInUserType === 'principal' ||
      loggedInUserType === 'cfa' ||
      loggedInUserType === 'sales'
    ) {
      return workspace?.spaceName;
    }
    if (loggedInUserType === 'distributor') {
      return selectedPrincipal?.spaceName;
    }
    return '';
  }, [loggedInUserType, workspace, selectedPrincipal]);

  return {
    addingItems: {
      title: '🛒 New Order Created 🎉',
      image: orderCardImg.orderCreated,
      subHeading: (
        <div
          className="text comms-font-size-regular"
          style={theme.fontConfig.regular}
        >
          Your order is ready for submission. Please review and submit
          <br />
          <br />
          <div>
            <span
              className="text comms-font-size-medium"
              style={theme.fontConfig.semiBoldRegFW}
            >
              {`Your requirement is
          
          `}
            </span>
            <br></br>
            <div
              style={{
                ...theme.fontConfig.regular,
                marginTop: 16,
                whiteSpace: 'pre-line',
              }}
            >
              {orderLines?.map(
                (line) => `${line?.skuName} - ${line?.quantity}\n`
              )}
            </div>
          </div>
        </div>
      ),
      infoSection1: [
        { key: '📦 Total SKU’s: ', value: order?.itemCount?.toString() || '-' },
      ],
      buttons: getButtons(['viewOrder'], onActionButton, buttonIsLoading),
      footerText: `Team ${sellerName}`,
    },
    submitted: {
      title: '📋Order Estimate',
      image: orderCardImg.orderSubmitted,
      subHeading: (
        <div
          className="text comms-font-size-regular"
          style={theme.fontConfig.regular}
        >
          Thanks for your confirmation! Your order estimate is
        </div>
      ),
      infoSection1: [
        {
          key: '🛍️ Order Id: ',
          value: order?.refOrderNumber || '',
        },

        { key: '📦 Total SKU’s: ', value: order?.itemCount?.toString() || '-' },
        {
          key: '💰 Total Order Value: ',
          value: `${getFormattedAmount(Number(order?.totalAmount) || 0)} ${
            Number(order?.orderSaving)
              ? `| Discount: ${getFormattedAmount(
                  Number(order?.orderSaving) / 100 || 0
                )}`
              : ''
          } ${
            Number(order?.tax)
              ? ` | Tax: ${getFormattedAmount(Number(order?.tax) || 0)}`
              : ''
          }`,
        },
        {
          key: '💳 Net Order Value: ',
          value: getFormattedAmount(Number(order?.netAmount) || 0),
        },
      ],
      buttons: getButtons(['viewOrder'], onActionButton, buttonIsLoading),
      footerText: `Team ${sellerName}`,
    },
    approved: {
      title: '✅ Final Order Estimate',
      image: orderCardImg.orderConfirmed,
      subHeading: (
        <div
          className="text comms-font-size-regular"
          style={theme.fontConfig.regular}
        >
          Your order is confirmed!
        </div>
      ),
      infoSection1: [
        {
          key: '🛍️ Order No: ',
          value: order?.refOrderNumber?.toString() || '',
        },
        { key: '📦 Total SKU’s: ', value: order?.itemCount?.toString() || '-' },
        {
          key: '💰 Total Order Value: ',
          value: `${getFormattedAmount(Number(order?.totalAmount) || 0)} ${
            Number(order?.orderSaving)
              ? `| Discount: ${getFormattedAmount(
                  Number(order?.orderSaving) / 100 || 0
                )}`
              : ''
          } ${
            Number(order?.tax)
              ? ` | Tax: ${getFormattedAmount(Number(order?.tax) || 0)}`
              : ''
          }`,
        },
        {
          key: '💳 Net Order Value: ',
          value: getFormattedAmount(Number(order?.netAmount) || 0),
        },
      ],
      buttons: getButtons(
        loggedInUserType !== 'distributor'
          ? ['createInvoice', 'viewOrder']
          : ['viewOrder'],
        onActionButton,
        buttonIsLoading
      ),
      footerText: `Team ${sellerName}`,
    },
    invoice: {
      title: '💵 Invoice Details',
      image: orderCardImg.invoiceCreated,
      subHeading: (
        <div
          className="text comms-font-size-regular"
          style={theme.fontConfig.regular}
        >
          A new invoice is created!
          <br />
          {/* Order No:{' '}
          <span className="link">{invoice?.refOrderNumber ?? '-'}</span> */}
        </div>
      ),
      infoSection1: [
        {
          key: '🛍️ Order Id: ',
          value: order?.refOrderNumber || '',
        },
        { key: '📄 Invoice No. : ', value: invoice?.invoiceNumber || '-' },
        {
          key: '💸 Total Invoiced Value: ',
          value: getFormattedAmount(Number(invoice?.invoiceAmount) || 0),
        },
        {
          key: '🗓️ Invoice Date: ',
          value: invoice?.invoiceDate
            ? moment(invoice?.invoiceDate).format('DD/MM/YYYY')
            : '-',
        },
        {
          key: '⏰ Due Date: ',
          value: invoice?.dueDate
            ? moment(invoice?.dueDate).format('DD/MM/YYYY')
            : '-',
        },
      ],
      buttons: getButtons(
        ['viewOrder', 'viewInvoice', 'downloadInvoice'],
        onActionButton,
        buttonIsLoading
      ),
      footerText: `Team ${sellerName}`,
    },
    requirement: {
      title: '',
      image: orderCardImg.requiremt,
      infoSection1: [],
      subHeading: (
        <div
          className="text comms-font-size-regular"
          style={theme.fontConfig.semiBold}
        >
          {`Your requirement is
          
          `}
          <br></br>
          <div
            style={{
              ...theme.fontConfig.regular,
              marginTop: 16,
              whiteSpace: 'pre-line',
            }}
          >
            {parts?.map((line, index) => `${index + 1}. ${line}\n`)}
          </div>
        </div>
      ),
    },
    modified: {
      title: '📋Modified Order Estimate',
      image:
        'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/Order+modified.png',
      subHeading: (
        <div
          className="text comms-font-size-regular"
          style={theme.fontConfig.regular}
        >
          Your order has been modified. Here is the updated estimate.
        </div>
      ),
      infoSection1: [
        { key: '📦 Total SKU’s: ', value: order?.itemCount?.toString() || '-' },
        {
          key: '💰 Total Order Value: ',
          value: `${getFormattedAmount(Number(order?.totalAmount) || 0)} ${
            Number(order?.orderSaving)
              ? `| Discount: ${getFormattedAmount(
                  Number(order?.orderSaving) / 100 || 0
                )}`
              : ''
          } ${
            Number(order?.tax)
              ? ` | Tax: ${getFormattedAmount(Number(order?.tax) || 0)}`
              : ''
          }`,
        },
        {
          key: '💳 Net Order Value: ',
          value: getFormattedAmount(Number(order?.netAmount) || 0),
        },
      ],
      buttons: getButtons(['viewOrder'], onActionButton, buttonIsLoading),
      footerText: `Team ${sellerName}`,
    },
  };
};

const actionsButtons = (
  buttonIsLoading: {
    [key: string]: boolean;
  },
  onActionButton?: (type: ChatActionType) => void
): {
  [key: string]: {
    text: string;
    onClick: () => void;
    color?: string;
    isLoading?: boolean;
  };
} => ({
  viewOrder: {
    text: 'View Order',
    onClick: () => onActionButton(ChatActionType.VIEW_ORDER),
  },
  downloadInvoice: {
    text: 'Download Invoice',
    onClick: () => onActionButton(ChatActionType.DOWNLOAD_INVOICE),
    isLoading: buttonIsLoading['downloadInvoice'],
  },
  viewInvoice: {
    text: 'View Invoice',
    onClick: () => onActionButton(ChatActionType.VIEW_INVOICE),
  },
  createInvoice: {
    text: 'Upload Invoice',
    onClick: () => onActionButton(ChatActionType.CREATE_INVOICE),
  },
});

const getButtons = (
  buttons: string[],
  onActionButton: (type: ChatActionType) => void,
  buttonIsLoading: {
    [key: string]: boolean;
  }
) =>
  buttons.map((buttonKey) => ({
    ...actionsButtons(buttonIsLoading, onActionButton)[buttonKey],
    id: buttonKey,
  }));
