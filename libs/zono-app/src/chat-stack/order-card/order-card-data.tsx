import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import moment from 'moment';
import { getFormattedAmount } from '../../helpers';
import { colors, globalStyles } from '../../styles';
import {
  ChatActionType,
  InvoiceMessage,
  LoggedInUserType,
  OrderMessage,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

const pngUrl = {
  orderCreated:
    'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/Draft+Order.png',
  orderSubmitted:
    'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/ORDER+Submitted.png',
  orderConfirmed:
    'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/ORDER+Confirmed.png',
  invoiceCreated:
    'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/Group+377488.png',
  requiremt:
    'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/Requirement.png',
  modified:
    'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/Order+modified.png',
};

interface OrderCardDataProps {
  title?: string;
  subTitle?: string;
  subHeading?: JSX.Element;
  image?: string; // Change type according to your image source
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

const OrderCardData = (
  data: any, // Adjust type according to your data
  onActionButton: (type: any) => void, // Adjust type according to your action type
  loggedInUserType: LoggedInUserType, // Adjust type according to your user type
  buttonIsLoading: { [key: string]: boolean }
): Record<string, OrderCardDataProps> => {
  const order = data as OrderMessage;
  const invoice = data as InvoiceMessage;

  const str = order.text;
  const parts = str?.split('/n');
  const orderLines = order?.orderLines;
  const workspace = useAppSelector(getWorkspace);

  const sellerName = workspace.spaceName; // Implement seller name logic based on your use case

  return {
    addingItems: {
      title: '🛒 New Order Created 🎉',
      image: pngUrl.orderCreated,
      subHeading: (
        <View>
          <Text style={styles.text}>
            Your order is ready for submission. Please review and submit
          </Text>
          <Text style={styles.text}>{`Your requirement is`}</Text>
        </View>
      ),
      infoSection1: [
        { key: '📦 Total SKU’s: ', value: order?.itemCount?.toString() || '-' },
      ],
      buttons: getButtons(['viewOrder'], onActionButton, buttonIsLoading),
      footerText: `Team ${sellerName}`,
    },
    submitted: {
      title: '📋Order Estimate',
      image: pngUrl.orderSubmitted,
      subHeading: (
        <Text style={styles.text}>
          Thanks for your confirmation! Your order estimate is
        </Text>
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
      image: pngUrl.orderConfirmed,
      subHeading: <Text style={styles.text}>Your order is confirmed!</Text>,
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
      image: pngUrl.invoiceCreated,
      subHeading: <Text style={styles.text}>A new invoice is created!</Text>,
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
      image: pngUrl.requiremt,
      infoSection1: [],
      subHeading: (
        <View>
          <Text style={styles.text}>Your requirement is</Text>
          <Text style={styles.text}>
            {/* Add line breaks and enumerate each line */}
            {parts?.map((line, index) => `${index + 1}. ${line}\n`)}
          </Text>
        </View>
      ),
    },
    modified: {
      title: '📋Modified Order Estimate',
      image:
        'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/Order+modified.png',
      subHeading: (
        <Text style={styles.text}>
          Your order has been modified. Here is the updated estimate.
        </Text>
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
  buttonIsLoading: { [key: string]: boolean },
  onActionButton?: (type: any) => void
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
  onActionButton: (type: any) => void,
  buttonIsLoading: { [key: string]: boolean }
) =>
  buttons.map((buttonKey) => ({
    ...actionsButtons(buttonIsLoading, onActionButton)[buttonKey],
    id: buttonKey,
  }));

const styles = StyleSheet.create({
  text: {
    color: colors['lightTheme'].black,
    lineHeight: 19,
    letterSpacing: -0.14,
    ...globalStyles.ttHovesRegular14,
  },
  // Add more styles as needed
});

export default OrderCardData;
