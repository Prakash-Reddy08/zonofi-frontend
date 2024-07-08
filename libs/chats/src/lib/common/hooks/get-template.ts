import { useMemo } from 'react';
import {
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspace,
  store,
  useAppSelector,
  useGetLoggedInUserType,
  ChatActionType,
  OrderImportSourceEnum,
  dispatch,
  updateChatActionDrawer,
} from '@zonofi/seller-rtk-store';
import {
  getFormattedAmount,
  ImageFileExtentions,
  InvoiceMessage,
  Media,
  MessageType,
  OrderMessage,
  PaymentMessage,
  Template,
  invoiceMessageSchema,
  mediaSchema,
  orderMessageSchema,
  paymentMessageSchema,
} from '@zonofi/common';
import moment from 'moment';
import { z } from 'zod';
import { isArray, isUndefined } from 'lodash';

export const onViewOrder = (data: OrderMessage | InvoiceMessage) => {
  dispatch(
    updateChatActionDrawer({
      open: true,
      type: ChatActionType.VIEW_ORDER,
      entityId:
        data?.orderType === OrderImportSourceEnum.MANUAL
          ? String(data?.orderId)
          : data?.poFileId || (data as OrderMessage)?.poNumber,
      customerId: data?.inviteId || '',
    })
  );
};

export const onUploadInvoice = (data: OrderMessage) => {
  dispatch(
    updateChatActionDrawer({
      open: true,
      type: ChatActionType.CREATE_INVOICE,
      entityId: String(data?.orderId),
      customerId: data?.inviteId || '',
    })
  );
};

export const onViewInvoice = (data: InvoiceMessage) => {
  dispatch(
    updateChatActionDrawer({
      open: true,
      type: ChatActionType.VIEW_INVOICE,
      entityId: data?.invoiceId,
      customerId: data?.inviteId || '',
    })
  );
};

export const onReviewInvoice = (data: PaymentMessage) => {
  dispatch(
    updateChatActionDrawer({
      open: true,
      type: ChatActionType.REVIEW_PAYMENT_INVOICE,
      suggestions: isArray(data?.invoice)
        ? data?.invoice?.map(({ invoiceId }) => invoiceId) || []
        : [],
      customerId: isArray(data?.invoice)
        ? data?.invoice?.[0]?.inviteId
        : data?.invoice?.inviteId || '',
    })
  );
};

const getOrderTemplate = (data: OrderMessage, sellerName: string): Template => {
  const { status } = data;
  switch (status) {
    case 'AddingItems':
      return {
        name: 'order_draft',
        components: [
          {
            type: 'HEADER',
            format: 'IMAGE',
            parameters: [
              'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/Draft+Order.png',
            ],
          },
          {
            type: 'BODY',
            text: '🏠 {{3}}\n-------------------------------------------------\n🛒 New Order Created 🎉*\n\nYour order is ready for submission. Please review and submit\n\n*Your Requirement is*\n{{2}}\n\n📦 Total SKU’s: *{{1}}*\n\nTeam {{3}}',
            parameters: [
              data?.itemCount?.toString() || '-',
              data?.orderLines
                ?.map((line) => `${line?.skuName} - ${line?.quantity}`)
                .join('\n') || '',
              sellerName,
            ],
          },
          {
            type: 'BUTTONS',
            buttons: [
              {
                type: 'ACTION',
                text: 'View Order',
                action: () => onViewOrder(data),
              },
            ],
          },
        ],
      };
    case 'SubmittedByCustomer':
      if (data.isModified)
        return {
          name: 'order_modified',
          components: [
            {
              type: 'HEADER',
              format: 'IMAGE',
              parameters: [
                'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/Order+modified.png',
              ],
            },
            {
              type: 'BODY',
              text: '🏠 {{5}}\n-------------------------------------------------\n*📋Modified Order Estimate*\n\nYour order has been modified. Here is the updated estimate.\n\n🛍️ Order No: *{{1}}*\n📦 Total SKU’s: *{{2}}*\n💰 Total Order Value: *{{3}}*\n💳 Net Order Value: *{{4}}*\n\nTeam {{5}}',
              parameters: [
                data?.refOrderNumber || '-',
                data?.itemCount?.toString() || '-',
                `${getFormattedAmount(Number(data?.totalAmount) || 0)} ${
                  Number(data?.orderSaving)
                    ? `| Discount: ${getFormattedAmount(
                        Number(data?.orderSaving) / 100 || 0
                      )}`
                    : ''
                } ${
                  Number(data?.tax)
                    ? ` | Tax: ${getFormattedAmount(Number(data?.tax) || 0)}`
                    : ''
                }`,
                getFormattedAmount(Number(data?.netAmount) || 0),
                sellerName,
              ],
            },
            {
              type: 'BUTTONS',
              buttons: [
                {
                  type: 'ACTION',
                  text: 'View Order',
                  action: () => onViewOrder(data),
                },
              ],
            },
          ],
        };
      return {
        name: 'order_submitted',
        components: [
          {
            type: 'HEADER',
            format: 'IMAGE',
            parameters: [
              'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/Order+Received.png',
            ],
          },
          {
            type: 'BODY',
            text: '🏠 {{5}}\n-------------------------------------------------\n*📋Order Estimate*\n\nThanks for your confirmation! Your order estimate is\n\n🛍️ Order No: *{{1}}*\n📦 Total SKU’s: *{{2}}*\n💰 Total Order Value: *{{3}}*\n💳 Net Order Value: *{{4}}*\n\nTeam {{5}}',
            parameters: [
              data?.refOrderNumber || '-',
              data?.itemCount?.toString() || '-',
              `${getFormattedAmount(Number(data?.totalAmount) || 0)} ${
                Number(data?.orderSaving)
                  ? `| Discount: ${getFormattedAmount(
                      Number(data?.orderSaving) / 100 || 0
                    )}`
                  : ''
              } ${
                Number(data?.tax)
                  ? ` | Tax: ${getFormattedAmount(Number(data?.tax) || 0)}`
                  : ''
              }`,
              getFormattedAmount(Number(data?.netAmount) || 0),
              sellerName,
            ],
          },
          {
            type: 'BUTTONS',
            buttons: [
              {
                type: 'ACTION',
                text: 'View Order',
                action: () => onViewOrder(data),
              },
            ],
          },
        ],
      };
    case 'Approved':
      return {
        name: 'order_accepted',
        components: [
          {
            type: 'HEADER',
            format: 'IMAGE',
            parameters: [
              'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/ORDER+Confirmed.png',
            ],
          },
          {
            type: 'BODY',
            text: '🏠 {{5}}\n----------------------------------------\n*✅ Final Order Estimate*\n \nYour order is confirmed!\n \n🛍️ Order No: *{{1}}*\n📦 Total SKU’s: *{{2}}*\n💰 Total Order Value: *{{3}}*\n💳 Net Order Value: *{{4}}*\n\nTeam {{5}}',
            parameters: [
              data?.refOrderNumber || '-',
              data?.itemCount?.toString() || '-',
              `${getFormattedAmount(Number(data?.totalAmount) || 0)} ${
                Number(data?.orderSaving)
                  ? `| Discount: ${getFormattedAmount(
                      Number(data?.orderSaving) / 100 || 0
                    )}`
                  : ''
              } ${
                Number(data?.tax)
                  ? ` | Tax: ${getFormattedAmount(Number(data?.tax) || 0)}`
                  : ''
              }`,
              getFormattedAmount(Number(data?.netAmount) || 0),
              sellerName,
            ],
          },
          {
            type: 'BUTTONS',
            buttons: [
              {
                type: 'ACTION',
                text: 'Upload Invoices',
                action: () => onUploadInvoice(data),
              },
              {
                type: 'ACTION',
                text: 'View Order',
                action: () => onViewOrder(data),
              },
            ],
          },
        ],
      };
    default:
      return {
        name: '',
        components: [],
      };
  }
};

const getInvoiceTemplate = (
  data: InvoiceMessage,
  sellerName: string
): Template => {
  return {
    name: 'invoice',
    components: [
      {
        type: 'HEADER',
        format: 'IMAGE',
        parameters: [
          'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/Group+377488.png',
        ],
      },
      {
        type: 'BODY',
        text: '🏠 {{6}}\n-------------------------------------------------\n💵 Invoice Details*\n\nA new invoice is created!\n\n🛍️ Order Id: *{{1}}*\n📄 Invoice No. : *{{2}}*\n💸 Total Invoiced Value: *{{3}}*\n🗓️ Invoice Date: *{{4}}*\n⏰ Due Date: *{{5}}*\n\nTeam {{6}}',
        parameters: [
          data?.refOrderNumber || '-',
          data?.invoiceNumber || '-',
          getFormattedAmount(Number(data?.invoiceAmount) || 0),
          data?.invoiceDate
            ? moment(data?.invoiceDate).format('DD/MM/YYYY')
            : '-',
          data?.dueDate ? moment(data?.dueDate).format('DD/MM/YYYY') : '-',
          sellerName,
        ],
      },
      {
        type: 'BUTTONS',
        buttons: [
          {
            type: 'ACTION',
            text: 'View Order',
            action: () => onViewOrder(data),
          },
          {
            type: 'ACTION',
            text: 'View Invoice',
            action: () => onViewInvoice(data),
          },
          {
            type: 'ACTION',
            text: 'Download Invoice',
          },
        ],
      },
    ],
  };
};

const getTextTemplate = (text: string): Template => {
  return { name: 'text', components: [{ type: 'BODY', text: text }] };
};

const getMediaTemplate = (file: Media, text?: string): Template => {
  return {
    name: 'media',
    components: [
      {
        type: 'BODY',
        format: ImageFileExtentions.includes(file.cntType) ? 'IMAGE' : 'FILE',
        parameters: [file.cUrl || '', file.name],
      },
      {
        type: 'BODY',
        text: text,
      },
    ],
  };
};

const getPaymentTemplate = (
  data: PaymentMessage,
  sellerName: string,
  customerName: string
): Template => {
  const { status, invoice, fileUrl = '' } = data;
  switch (status) {
    case 'sendPaymentRequest':
      if (isArray(invoice)) {
        return {
          name: 'payment_request_with_invoice',
          components: [
            { type: 'HEADER', text: 'Sent Payment Request' },
            { type: 'BODY', format: 'IMAGE', parameters: [fileUrl] },
            {
              type: 'BODY',
              text: '🏠 {{6}}\n-------------------------------------------------\n*💳 Payment Request:*\n\nYour Company, *{{1}}*, has an outstanding amount *{{2}}*\n\n🆔 Invoice Number: *{{3}}*\n🗓️ Invoice Date: *{{4}}*\n💲 Amount Pending: *{{5}}*\n\nPlease make the required payment as soon as possible. We appreciate your business with us 😊.',
              parameters: [
                customerName,
                getFormattedAmount(data?.amount),
                `${invoice
                  ?.map(({ docNumber }) => docNumber)
                  .slice(0, 2)
                  .join(', ')}${(invoice || [])?.length > 2 ? ', ...' : ''}` ||
                  '-',
                invoice[0]?.invoiceDate || '-',
                getFormattedAmount(data?.amount),
                sellerName,
              ],
            },
            {
              type: 'BUTTONS',
              buttons: [
                {
                  type: 'ACTION',
                  text: 'Review Invoices',
                  action: () => onReviewInvoice(data),
                },
              ],
            },
          ],
        };
      } else {
        return {
          name: 'payment_request_without_invoice',
          components: [
            { type: 'HEADER', text: 'Sent Payment Request' },
            { type: 'BODY', format: 'IMAGE', parameters: [fileUrl] },
            {
              type: 'BODY',
              text: '🏠 {{3}}\n-------------------------------------------------\n*💳 Payment Request:*\n\nYour Company, *{{1}}*, has an outstanding amount *{{2}}*\n\nPlease make the required payment as soon as possible. We appreciate your business with us 😊.',
              parameters: [
                customerName,
                getFormattedAmount(data?.amount),
                sellerName,
              ],
            },
          ],
        };
      }
    case 'SNT':
      return {
        name: 'payment_sent',
        components: [
          {
            type: 'HEADER',
            format: 'IMAGE',
            parameters: [
              'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/Payment+Received.png',
            ],
          },
          {
            type: 'BODY',
            text: `🏠 {{6}}\n----------------------------------------\nThanks for making the payment! We'll confirm the receipt shortly!\n \n *Your Payment Details* \n \n🗓️ Date:  *{{1}}*\n💲Amount Received: *{{2}}*\n🏛️ Bank Transaction Id: *{{3}}*\n🆔 UPI ID: *{{4}}*\n🔁 UPI Transaction Id: *{{5}}*\n\nTeam {{6}}`,
            parameters: [
              moment(data.paymentDate)
                .add(-5, 'hours')
                .add(-30, 'minutes')
                .format('DD/MM/YYYY, h:mm a'),
              getFormattedAmount(Number(data?.amountReceived) || 0),
              data?.bankTransactionId || '-',
              data?.upiId || '-',
              data?.paymentRefCode || '-',
              sellerName,
            ],
          },
          {
            type: 'BUTTONS',
            buttons: [
              { type: 'ACTION', text: 'Confirm Payment Received' },
              { type: 'ACTION', text: 'Payment Not Received' },
            ],
          },
        ],
      };
    case 'CNF':
      return {
        name: 'payment_confirmed',
        components: [
          {
            type: 'HEADER',
            format: 'IMAGE',
            parameters: [
              'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/paymentConfirmation.png',
            ],
          },
          {
            type: 'BODY',
            text: `🏠 {{6}}\n----------------------------------------\nYour payment has been received and confirmed! We'll update your ledger accordingly.\n \n *Payment Details Confirmed* \n \n🗓️ Date:  *{{1}}*\n💲Amount Received: *{{2}}*\n🏛️ Bank Transaction Id: *{{3}}*\n🆔 UPI ID: *{{4}}*\n🔁 UPI Transaction Id: *{{5}}*\n\nTeam {{6}}`,
            parameters: [
              moment(data.paymentDate)
                .add(-5, 'hours')
                .add(-30, 'minutes')
                .format('DD/MM/YYYY, h:mm a'),
              getFormattedAmount(data?.amountReceived || 0),
              data?.bankTransactionId || '-',
              data?.upiId || '-',
              data?.paymentRefCode || '-',
              sellerName,
            ],
          },
        ],
      };
    default:
      return {
        name: '',
        components: [],
      };
  }
};

const dataSchema: Partial<Record<MessageType, any>> = {
  [MessageType.ORDER]: orderMessageSchema,
  [MessageType.INVOICE]: invoiceMessageSchema,
  [MessageType.TEXT]: z.string(),
  [MessageType.WHATSAPP_TEMPLATE]: z.string(),
  [MessageType.MEDIA]: mediaSchema,
  [MessageType.PAYMENT]: paymentMessageSchema,
};

export const useGetTemplateFromData = (
  type: MessageType,
  data: any
): Template => {
  const loggedInUserType = useGetLoggedInUserType();
  const workspace = getWorkspace(store.getState());
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const channel = useAppSelector(getCurrentChannel);

  const sellerName = useMemo(() => {
    if (
      loggedInUserType === 'principal' ||
      loggedInUserType === 'cfa' ||
      loggedInUserType === 'sales'
    ) {
      return workspace?.spaceName || '';
    }
    if (loggedInUserType === 'distributor') {
      return selectedPrincipal?.spaceName || '';
    }
    return '';
  }, [loggedInUserType, workspace, selectedPrincipal]);

  if (isUndefined(data)) return { name: '', components: [] };

  const currentSchema = dataSchema?.[type];
  if (currentSchema) {
    const parseSchema = currentSchema.safeParse(data);
    console.log(
      'parseSchema: ',
      parseSchema.success ? parseSchema.data : parseSchema.error?.issues
    );
    if (parseSchema.success) {
      switch (type) {
        case MessageType.ORDER:
          return getOrderTemplate(data, sellerName);
        case MessageType.INVOICE:
          return getInvoiceTemplate(data, sellerName);
        case MessageType.TEXT:
        case MessageType.WHATSAPP_TEMPLATE:
          return getTextTemplate(data);
        case MessageType.MEDIA:
          return getMediaTemplate(data);
        case MessageType.PAYMENT:
          return getPaymentTemplate(data, sellerName, channel?.channelName);
        default:
          return { name: '', components: [] };
      }
    } else {
      return { name: '', components: [] };
    }
  } else {
    return { name: '', components: [] };
  }
};
