import { useMemo } from 'react';
import {
  InvoiceMessage,
  MessageType,
  OrderMessage,
  Template,
  invoiceMessageSchema,
  orderMessageSchema,
} from '../schema';
import {
  getSelectedPrincipalAccount,
  getWorkspace,
  store,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import { onUploadInvoice, onViewInvoice, onViewOrder } from './actions';
import moment from 'moment';
import { z } from 'zod';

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

const dataSchema: Partial<Record<MessageType, z.AnyZodObject | z.ZodString>> = {
  [MessageType.ORDER]: orderMessageSchema,
  [MessageType.INVOICE]: invoiceMessageSchema,
  [MessageType.TEXT]: z.string(),
  [MessageType.WHATSAPP_TEMPLATE]: z.string(),
};

export const useGetTemplateFromData = (
  type: MessageType,
  data: any
): Template => {
  const loggedInUserType = useGetLoggedInUserType();
  const workspace = getWorkspace(store.getState());
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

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
