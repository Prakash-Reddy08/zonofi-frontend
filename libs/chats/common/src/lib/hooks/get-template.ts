import { useMemo } from 'react';
import {
  dispatch,
  getSelectedPrincipalAccount,
  getWorkspace,
  OrderImportSourceEnum,
  store,
  updateChatActionDrawer,
  updateSelectedMessage,
  useAppSelector,
  useGetLoggedInUserType,
  getSelectedMessage,
  getAllChannelsAndThreads,
} from '@zonofi/seller-rtk-store';
import {
  getFormattedAmount,
  InvoiceMessage,
  OrderMessage,
  PaymentMessage,
  MsgTemplate,
  messageTemplateSchema,
  TemplateParams,
  TemplateComponents,
  templateParams,
  MessageType,
  InvoiceListItem,
  Media,
  ChatActionType,
  MessageEnvelope,
  MessageActionType,
  PaymentInvoiceData,
  invoiceArraySchema,
  ImageFileExtentions,
  transformSchema,
  templateSchemaV2,
  isWeb,
  noIntentTemplateSchema,
  NoIntentTemplate,
  textSchema,
  CampaignMessage,
  interactiveSchema,
  WhatsAppInteractive,
} from '@zonofi/common';
import moment from 'moment';
import { isArray, isEmpty, isUndefined, template } from 'lodash';
import { TemplateButtonKeys, TemplateKeys } from '../components';

interface TemplateButtons {
  text: string;
  onPress: () => void;
  color?: string;
  condition: boolean;
  isLoading?: boolean;
  disabled?: boolean;
}

const TemplateComponentsMap: Record<TemplateKeys, TemplateComponents> = {
  payment_received: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      text: "🏠 {{6}}\n--------------------------------------------\nThanks for making the payment! We'll confirm the receipt shortly\n \nYour Payment Details:\n \n🗓️Date: {{1}}\n💲Amount Received: {{2}}\n🏛️Bank Transaction Id: {{3}}\n🆔UPI ID: {{4}}\n🔁UPI Transaction Id: {{5}}\n\nTeam {{6}}",
      type: 'BODY',
    },
  ],
  billed_order: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      type: 'BODY',
      text: '🏠 {{6}}\n-------------------------------------------------\n💵 Invoice Details*\n\nA new invoice is created!\n\n🛍️ Order Id: *{{1}}*\n📄 Invoice No. : *{{2}}*\n💸 Total Invoiced Value: *{{3}}*\n🗓️ Invoice Date: *{{4}}*\n⏰ Due Date: *{{5}}*\n\nTeam {{6}}',
    },
  ],
  order_confirmed_seller: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      type: 'BODY',
      text: '🏠 {{5}}\n----------------------------------------\n*✅ Final Order Estimate*\n \nYour order is confirmed!\n \n🛍️ Order No: *{{1}}*\n📦 Total SKU’s: *{{2}}*\n💰 Total Order Value: *{{3}}*\n💳 Net Order Value: *{{4}}*\n\nTeam {{5}}',
    },
  ],
  order_submitted: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      type: 'BODY',
      text: '🏠 {{5}}\n----------------------------------------\n*📋Order Estimate*\n\nThanks for your confirmation! Your order estimate is\n\n🛍️ Order No: *{{1}}*\n📦 Total SKU’s: *{{2}}*\n💰 Total Order Value: *{{3}}*\n💳 Net Order Value: *{{4}}*\n\nTeam {{5}}',
    },
  ],
  order_modified: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      text: '🏠 {{4}}\n----------------------------------------\n📋 Modified Order Estimate\n \nYour order has been modified, Here is the updated estimate.\n \n📦 Total SKUs: *{{1}}*\n💰 Total Order Value: {{2}}\n💳 Net Order Value: *{{3}}*\n\nTeam {{4}}',
      type: 'BODY',
    },
  ],
  new_order_created: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      text: '🏠 {{5}}\n-------------------------------------------------\n🛒 *New Order Created 🎉*\n\nYour order is ready for submission. Please review and submit\n\n*Your Requirement is*\n{{1}}\n{{2}}\n📦 Total SKUs: {{3}}\n{{4}}\n\nTeam {{5}}',
      type: 'BODY',
    },
  ],
  payment_request_with_invoices: [
    {
      type: 'HEADER',
      format: 'IMAGE',
      text: 'Payment Request',
    },
    {
      type: 'BODY',
      text: '🏠 {{5}}\n-------------------------------------------------\n*💳 Payment Request:*\n\nYour Company, *{{1}}*, has an outstanding amount *{{2}}*\n\n🆔 Invoice Number: *{{3}}*\n🗓️ Invoice Date: *{{4}}*\n💲 Amount Pending: *{{2}}*\n\nPlease make the required payment as soon as possible. We appreciate your business with us 😊.',
    },
  ],
  payment_request_with_amount: [
    { type: 'HEADER', format: 'IMAGE', text: 'Payment Request' },
    {
      type: 'BODY',
      text: '🏠 {{3}}\n-------------------------------------------------\n*💳 Payment Request:*\n\nYour Company, *{{1}}*, has an outstanding amount *{{2}}*\n\nPlease make the required payment as soon as possible. We appreciate your business with us 😊.',
    },
  ],
  payment_confirmation: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      text: "🏠 {{6}}\n---------------------------------------------------\nYour payment has been received and confirmed! We'll update your ledger accordingly.\n \n*Payment Details Confirmed*\n \n🗓️Date: {{1}}\n💲Amount Received: {{2}}\n🏛️Bank Transaction Id: {{3}}\n🆔UPI ID: {{4}}\n🔁UPI Transaction Id: {{5}}\n\nTeam {{6}}",
      type: 'BODY',
    },
  ],
  invoice_list: [
    { type: 'HEADER', text: `Sent {{1}} Invoices` },
    { type: 'BODY', text: '🧾Invoices: \n\n {{1}}' },
  ],
  campaign: [
    {
      type: 'HEADER',
      format: 'IMAGE',
    },
    {
      text: '🏠 *{{1}}*\n--------------------------------------------\n*{{2}}*\n\nAmazing Offer on *{{3}}*\n\n🔥 *Hurry up !!! Get your exclusive quote today.*\n\nTeam\n*{{1}}*',
      type: 'BODY',
    },
  ],
  dispatch: [
    {
      text: '🏠 *{{1}}*\n------------------------------\n📄 *Dispatch*\n\nPlease find the dispatch information below. If you have any questions, feel free to reach out to us.\n\n📅 Dispatch Date: *{{2}}*\n📄 Dispatch Document: *{{3}}*\n🚚 Transporter: *{{4}}*\n🚗 Vehicle Number: *{{5}}*\n📜 Delivery Terms: *{{6}}*\n\nTeam, \n*{{1}}*',
      type: 'BODY',
    },
  ],
  media: [],
  unknown: [{ type: 'BODY', text: 'This message cannot be displayed' }],
};

interface ButtonPayload {
  customerId: string;
  entityId?: string;
  suggestions?: string[];
}

const onButtonPress = (
  type: string,
  props: MessageEnvelope | ButtonPayload
) => {
  if ((Object.values(ChatActionType) as string[]).includes(type)) {
    const payload = props as ButtonPayload;
    const { customerId, entityId, suggestions } = payload;
    dispatch(
      updateChatActionDrawer({
        open: true,
        type: type as ChatActionType,
        customerId,
        entityId,
        suggestions,
      })
    );
  } else {
    const payload = props as MessageEnvelope;
    dispatch(
      updateSelectedMessage({
        action: type as MessageActionType,
        envelope: payload,
        isLoading: true,
      })
    );
  }
};

const TemplateButtonsMap = (
  isDistrbutor: boolean,
  props: MessageEnvelope | ButtonPayload,
  isLoading?: boolean
): Record<TemplateButtonKeys, TemplateButtons> => ({
  view_order: {
    text: 'View Order',
    onPress: () => onButtonPress(ChatActionType.VIEW_ORDER, props),
    condition: true,
  },
  upload_invoice: {
    text: 'Upload Invoice',
    onPress: () => onButtonPress(ChatActionType.CREATE_INVOICE, props),
    condition: isDistrbutor,
  },
  view_invoice: {
    text: 'View Invoice',
    onPress: () => onButtonPress(ChatActionType.VIEW_INVOICE, props),
    condition: true,
  },
  download_invoice: {
    text: 'Download Invoice',
    onPress: () => onButtonPress('download_invoice', props),
    condition: true,
    isLoading: isLoading,
  },
  confirm_payment: {
    text: 'Confirm Payment Received',
    onPress: () => onButtonPress('confirm_payment', props),
    condition: isDistrbutor,
    disabled: Object.keys((props as MessageEnvelope).actions || {}).includes(
      'confirmPayment'
    ),
  },
  reject_payment: {
    text: 'Payment Not Received',
    onPress: () => onButtonPress('reject_payment', props),
    color: '#EA0500',
    condition: isDistrbutor,
    disabled: Object.keys((props as MessageEnvelope).actions || {}).includes(
      'rejectPayment'
    ),
  },
  review_invoice: {
    text: 'Review Invoices',
    onPress: () => onButtonPress(ChatActionType.REVIEW_PAYMENT_INVOICE, props),
    condition: isWeb(),
  },
  view_dispatch: {
    text: 'View Dispatch',
    onPress: () => onButtonPress(ChatActionType.VIEW_DISPATCH_NOTE, props),
    condition: isWeb(),
  },
});

const TemplateTypeButtonsMap: Record<TemplateKeys, TemplateButtonKeys[]> = {
  billed_order: ['view_order', 'view_invoice', 'download_invoice'],
  order_confirmed_seller: ['upload_invoice', 'view_order'],
  order_submitted: ['view_order'],
  order_modified: ['view_order'],
  new_order_created: ['view_order'],
  payment_request_with_invoices: ['review_invoice'],
  payment_request_with_amount: [],
  payment_confirmation: [],
  invoice_list: [],
  payment_received: ['confirm_payment', 'reject_payment'],
  unknown: [],
  campaign: [],
  media: [],
  dispatch: ['view_dispatch'],
};

const getTextTemplate = (text: string): MsgTemplate => {
  return {
    text: {
      params: [],
      components: [{ type: 'BODY', text: text }],
    },
  };
};

const getUnknownTemplate = (text: string): MsgTemplate => {
  if (!isEmpty(text)) return getTextTemplate(text);
  return {
    unknown: {
      params: [],
      components: [
        { type: 'BODY', text: 'Content for this message is unavailable' },
      ],
    },
  };
};

const getNoIntentTemplate = (
  url: string,
  type: 'document' | 'image',
  text: string,
  filename?: string
): MsgTemplate => {
  return {
    media: {
      params: [
        {
          type: 'header',
          parameters: [
            { type: type, [type]: { link: url, filename: filename } },
          ],
        },
      ],
      components: [
        {
          type: 'HEADER',
          format:
            type === 'image'
              ? 'IMAGE'
              : type === 'document'
              ? 'DOCUMENT'
              : undefined,
        },
        { type: 'BODY', text: text },
      ],
    },
  };
};

const getMediaTemplateFromObject = (
  media: Media[],
  text: string
): MsgTemplate => {
  const mediaParams = media.map(({ cUrl, path, cntType, name }) => ({
    type: 'header',
    parameters: [
      cntType.includes('image') || ImageFileExtentions.includes(cntType)
        ? { type: 'image', image: { link: path || cUrl, filename: name } }
        : {
            type: 'document',
            document: { link: path || cUrl, filename: name },
          },
    ],
  })) as TemplateParams;
  const mediaComponents = media.map(({ cntType }) =>
    cntType.includes('image')
      ? {
          type: 'HEADER',
          format: 'IMAGE',
        }
      : { type: 'HEADER', format: 'DOCUMENT' }
  ) as TemplateComponents;
  return {
    media: {
      params: mediaParams,
      components: [...mediaComponents, { type: 'BODY', text: text }],
    },
  };
};

const getOrderTemplateParams = (
  data: OrderMessage,
  sellerName: string
): Partial<Record<TemplateKeys, TemplateParams>> => {
  return {
    new_order_created: [
      {
        type: 'header',
        parameters: [
          {
            type: 'image',
            image: {
              link: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/Draft+Order.png',
            },
          },
        ],
      },
      {
        type: 'body',
        parameters: [
          {
            type: 'text',
            text:
              data?.orderLines
                ?.map((line) => `${line?.skuName} - ${line?.quantity}`)
                .join('\n') || '',
          },
          { type: 'text', text: '' },
          { type: 'text', text: data?.itemCount?.toString() || '-' },
          { type: 'text', text: '' },
          { type: 'text', text: sellerName },
        ],
      },
    ],
    order_submitted: [
      {
        type: 'header',
        parameters: [
          {
            type: 'image',
            image: {
              link: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/Order+Received.png',
            },
          },
        ],
      },
      {
        type: 'body',
        parameters: [
          { type: 'text', text: data?.refOrderNumber || '-' },
          { type: 'text', text: data?.itemCount?.toString() || '-' },
          {
            type: 'text',
            text: `${getFormattedAmount(Number(data?.totalAmount) || 0)} ${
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
          },
          {
            type: 'text',
            text: getFormattedAmount(Number(data?.netAmount) || 0),
          },
          { type: 'text', text: sellerName },
        ],
      },
    ],
    order_modified: [
      {
        type: 'header',
        parameters: [
          {
            type: 'image',
            image: {
              link: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/Order+modified.png',
            },
          },
        ],
      },
      {
        type: 'body',
        parameters: [
          { type: 'text', text: data?.refOrderNumber || '-' },
          { type: 'text', text: data?.itemCount?.toString() || '-' },
          {
            type: 'text',
            text: `${getFormattedAmount(Number(data?.totalAmount) || 0)} ${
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
          },
          {
            type: 'text',
            text: getFormattedAmount(Number(data?.netAmount) || 0),
          },
          { type: 'text', text: sellerName },
        ],
      },
    ],
    order_confirmed_seller: [
      {
        type: 'header',
        parameters: [
          {
            type: 'image',
            image: {
              link: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/ORDER+Confirmed.png',
            },
          },
        ],
      },
      {
        type: 'body',
        parameters: [
          { type: 'text', text: data?.refOrderNumber || '-' },
          { type: 'text', text: data?.itemCount?.toString() || '-' },
          {
            type: 'text',
            text: `${getFormattedAmount(Number(data?.totalAmount) || 0)} ${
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
          },
          {
            type: 'text',
            text: getFormattedAmount(Number(data?.netAmount) || 0),
          },
          { type: 'text', text: sellerName },
        ],
      },
    ],
  };
};

const getInvoiceTemplateParams = (
  data: InvoiceMessage,
  sellerName: string
): Partial<Record<TemplateKeys, TemplateParams>> => {
  return {
    billed_order: [
      {
        type: 'header',
        parameters: [
          {
            type: 'image',
            image: {
              link: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/Group+377488.png',
            },
          },
        ],
      },
      {
        type: 'body',
        parameters: [
          { type: 'text', text: data?.refOrderNumber || '-' },
          { type: 'text', text: data?.invoiceNumber || '-' },
          {
            type: 'text',
            text: getFormattedAmount(Number(data?.invoiceAmount) || 0),
          },
          {
            type: 'text',
            text: data?.invoiceDate
              ? moment(data?.invoiceDate).format('DD/MM/YYYY')
              : '-',
          },
          {
            type: 'text',
            text: data?.dueDate
              ? moment(data?.dueDate).format('DD/MM/YYYY')
              : '-',
          },
          { type: 'text', text: sellerName },
        ],
      },
    ],
  };
};

const getPaymentTemplateParams = (
  data: PaymentMessage,
  sellerName: string,
  customerName: string,
  fileUrl: string = ''
): Partial<Record<TemplateKeys, TemplateParams>> => {
  const invoice = isArray(data?.invoice) ? data?.invoice : [];
  return {
    payment_request_with_invoices: [
      {
        type: 'body',
        parameters: [
          {
            text: customerName,
            type: 'text',
          },
          {
            text: getFormattedAmount(data?.amount),
            type: 'text',
          },
          {
            text:
              `${invoice
                ?.map(({ docNumber }) => docNumber)
                .slice(0, 2)
                .join(', ')}${(invoice || [])?.length > 2 ? ', ...' : ''}` ||
              '-',

            type: 'text',
          },
          {
            text: invoice[0]?.invoiceDate || '-',
            type: 'text',
          },
          {
            text: sellerName,
            type: 'text',
          },
          {
            text: '   ',
            type: 'text',
          },
        ],
      },
      {
        type: 'header',
        parameters: [
          {
            image: {
              link: fileUrl,
            },
            type: 'image',
          },
        ],
      },
    ],
    payment_confirmation: [
      {
        type: 'body',
        parameters: [
          {
            text: moment(data.paymentDate)
              .add(-5, 'hours')
              .add(-30, 'minutes')
              .format('DD/MM/YYYY, h:mm a'),
            type: 'text',
          },
          {
            text: getFormattedAmount(data?.amountReceived || 0),
            type: 'text',
          },
          {
            text: data?.bankTransactionId || '-',
            type: 'text',
          },
          {
            text: data?.upiId || '-',
            type: 'text',
          },
          {
            text: data?.paymentRefCode || '-',
            type: 'text',
          },
          {
            text: sellerName,
            type: 'text',
          },
        ],
      },
      {
        type: 'header',
        parameters: [
          {
            image: {
              link: 'https://zono-digital-qa-templates.s3.ap-south-1.amazonaws.com/whatsappImages/MicrosoftTeams-image(1).png',
            },
            type: 'image',
          },
        ],
      },
    ],
    payment_request_with_amount: [
      {
        type: 'body',
        parameters: [
          {
            text: customerName,
            type: 'text',
          },
          {
            text: getFormattedAmount(data?.amount),
            type: 'text',
          },
          {
            text: sellerName,
            type: 'text',
          },
        ],
      },
      {
        type: 'header',
        parameters: [
          {
            image: {
              link: fileUrl,
            },
            type: 'image',
          },
        ],
      },
    ],
  };
};

const getListTemplateParams = (
  data: any
): Partial<Record<TemplateKeys, TemplateParams>> => {
  if (!isArray(data)) return { invoice_list: [] };
  return {
    invoice_list: [
      {
        type: 'header',
        parameters: [{ type: 'text', text: data?.length?.toString() }],
      },
      {
        type: 'body',
        parameters: [
          {
            type: 'text',
            text: data
              ?.map(
                (item: InvoiceListItem, index) =>
                  `${index > 8 ? index + 1 : ` ${index + 1}`}. ${
                    item.docNumber
                  } | Due Date: ${moment(item.dueDate).format(
                    'Do MMM'
                  )} | Amount: ${getFormattedAmount(
                    Number(item.invoiceAmount)
                  )}`
              )
              .join('\n'),
          },
        ],
      },
    ],
  };
};

const getCampaignParams = (
  data: CampaignMessage
): Partial<Record<TemplateKeys, TemplateParams>> => {
  return {
    campaign: [
      {
        type: 'body',
        parameters: [
          {
            text: data.sellerName,
            type: 'text',
          },
          {
            text: `*${data.name}*`,
            type: 'text',
          },
          {
            text: data.description,
            type: 'text',
          },
        ],
      },
      {
        type: 'header',
        parameters: [
          {
            image: {
              link: data.assetUrl,
            },
            type: 'image',
          },
        ],
      },
    ],
  };
};

const getTemplateKey = (status: string): TemplateKeys => {
  switch (status.toLowerCase()) {
    case 'addingitems':
      return 'new_order_created';
    case 'submittedbycustomer':
      return 'order_submitted';
    case 'modified':
      return 'order_modified';
    case 'approved':
      return 'order_confirmed_seller';
    case 'invoice':
      return 'billed_order';
    case 'requestwithinvoice':
      return 'payment_request_with_invoices';
    case 'requestwithoutinvoice':
      return 'payment_request_with_amount';
    case MessageType.INVOICE_LIST.toLowerCase():
      return 'invoice_list';
    case MessageType.CAMPAIGN.toLowerCase():
      return 'campaign';
    case MessageType.DISPATCH.toLowerCase():
      return 'dispatch';
    case MessageType.FORWARD.toLowerCase():
    case MessageType.ISSUE.toLowerCase():
      return 'media';
    case 'paymentreceived':
      return 'payment_received';
    default:
      return 'unknown';
  }
};

const replaceLinkInTemplate = (
  template: MsgTemplate,
  link?: string
): MsgTemplate => {
  // Create a new template object by mapping over its values
  const newTemplate = Object.fromEntries(
    Object.entries(template).map(([key, templateItem]) => {
      const newParams = templateItem.params.map((param) => {
        const newParameters = param.parameters.map((parameter) => {
          if (parameter.type === 'image' && parameter.image) {
            const currentLink = parameter.image.link;
            return {
              ...parameter,
              image: { ...parameter.image, link: link || currentLink },
            };
          }
          if (parameter.type === 'document' && parameter.document) {
            const currentLink = parameter.document.link;
            return {
              ...parameter,
              document: { ...parameter.document, link: link || currentLink },
            };
          }
          return parameter;
        });

        return {
          ...param,
          parameters: newParameters,
        };
      });

      return [key, { ...templateItem, params: newParams }];
    })
  );

  return newTemplate;
};

const getValidTemplate = (
  template: MsgTemplate,
  mediaLink?: string
): MsgTemplate => {
  let result: MsgTemplate = template;
  if (messageTemplateSchema.safeParse(template).success) {
    result = template;
  } else if (templateSchemaV2.safeParse(template).success) {
    result = transformSchema.parse(template) as MsgTemplate;
  }
  if (mediaLink) result = replaceLinkInTemplate(result, mediaLink);
  return result;
};

const getInteractiveTemplate = (template: WhatsAppInteractive): MsgTemplate => {
  const { body } = template || {};
  const { text = '' } = body || {};
  return {
    interative: {
      params: [],
      components: [{ type: 'BODY', text: text }],
    },
  };
};

export const useGetTemplateFromData = (
  envelope: MessageEnvelope
): { template: MsgTemplate; buttons: TemplateButtons[] } => {
  const { message, channel: channelId } = envelope || {};

  const {
    template: originalTemplate = {},
    text: msgText = '',
    data,
    type,
    media = [],
    inviteId,
  } = message || {};
  const loggedInUserType = useGetLoggedInUserType();
  const workspace = getWorkspace(store.getState());
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const { action, isLoading } = useAppSelector(getSelectedMessage) || {};
  const channel = getAllChannelsAndThreads(store.getState())[channelId];
  const { channelName, customerId } = channel || {};

  const text = textSchema.safeParse(msgText).success ? msgText : '';
  const msgData = data as any;
  const msgCustomerId = msgData?.inviteId || inviteId || customerId || '';

  const buttonPropsMap: Record<
    TemplateButtonKeys,
    MessageEnvelope | ButtonPayload
  > = {
    view_order: {
      customerId: msgCustomerId,
      entityId:
        msgData?.orderType === OrderImportSourceEnum.MANUAL
          ? String(msgData?.orderId)
          : msgData?.poFileId || msgData?.poNumber,
    },
    upload_invoice: {
      customerId: msgCustomerId,
      entityId: String(msgData?.orderId),
    },
    view_invoice: {
      customerId: msgCustomerId,
      entityId: msgData?.invoiceId,
    },
    download_invoice: envelope,
    confirm_payment: envelope,
    reject_payment: envelope,
    review_invoice: {
      customerId: msgCustomerId,
      suggestions: invoiceArraySchema.safeParse(msgData?.invoice).success
        ? (msgData?.invoice as PaymentInvoiceData)?.flatMap((x) =>
            x.isReminder
              ? x.docNumber?.replace(' ', '')?.replace(' ', '').split(',') || []
              : [x.docNumber]
          )
        : [],
    },
    view_dispatch: {
      customerId: msgCustomerId,
      entityId: msgData?.dispatchId,
    },
  };

  const sellerName = useMemo(() => {
    if (loggedInUserType === 'distributor') {
      return selectedPrincipal?.spaceName || '';
    } else {
      return workspace?.spaceName || '';
    }
  }, [loggedInUserType, workspace, selectedPrincipal]);

  const getButtons = (templateName: string) => {
    if (templateName in TemplateTypeButtonsMap)
      return TemplateTypeButtonsMap[templateName as TemplateKeys].map(
        (x) =>
          TemplateButtonsMap(
            loggedInUserType === 'distributor',
            buttonPropsMap[x],
            action === x && isLoading
          )[x]
      );
    return [];
  };

  let msgType = !isUndefined(msgData)
    ? msgData?.isModified
      ? 'Modified'
      : msgData?.status === 'sendPaymentRequest'
      ? isArray(msgData?.invoice)
        ? 'requestWithInvoice'
        : 'requestWithoutInvoice'
      : [MessageType.PAYMENT, MessageType.ORDER].includes(type)
      ? msgData?.status
      : type
    : undefined;
  if (type === MessageType.PAYMENT && msgData?.status === 'SNT') {
    console.log(msgData, type, msgType, message, 'debugging payment message');
    msgType = 'paymentReceived';
  }
  const templateName = msgType ? getTemplateKey(msgType) : undefined;

  if (type === MessageType.PAYMENT && msgData?.status === 'SNT') {
    console.log(templateName, 'debugging payment message 2');
  }
  if (type === MessageType.CHANNEL_UPDATE) {
    return { template: getTextTemplate(text), buttons: [] };
  } else if (type === MessageType.INTERACTIVE) {
    if (interactiveSchema.safeParse(originalTemplate).success) {
      return {
        template: getInteractiveTemplate(originalTemplate),
        buttons: [],
      };
    } else {
      return { template: getUnknownTemplate(''), buttons: [] };
    }
  } else if (originalTemplate && !isEmpty(originalTemplate)) {
    if (noIntentTemplateSchema.safeParse(originalTemplate).success) {
      const currentTemplate = Object.entries(
        originalTemplate as NoIntentTemplate
      )?.[0];
      const { caption, filename, url } = currentTemplate?.[1] || {};
      const type = currentTemplate?.[0] === 'document' ? 'document' : 'image';
      const temp = getNoIntentTemplate(url, type, caption, filename);
      return { template: temp, buttons: [] };
    }
    const mediaLink = media?.[0]?.cUrl;
    const template = getValidTemplate(
      originalTemplate as MsgTemplate,
      mediaLink
    );
    if (messageTemplateSchema.safeParse(template).success) {
      const curr = templateName ?? Object.keys(template)?.[0];
      const buttons = getButtons(curr);
      return { template, buttons };
    }
    if (
      templateParams.safeParse(Object.values(template)?.[0]?.params).success
    ) {
      const currentTemplate = Object.entries(template)?.[0] || {};
      const name = templateName ?? (currentTemplate[0] as TemplateKeys);
      const templateParams = currentTemplate[1]?.params || [];
      const templateComponents = TemplateComponentsMap?.[name] || [];
      const buttons = getButtons(name);

      return {
        template: {
          [name]: {
            params: templateParams,
            components: templateComponents,
          },
        },
        buttons,
      };
    }
  }
  if (!isUndefined(msgData)) {
    const orderTemplates = getOrderTemplateParams(
      data as OrderMessage,
      sellerName
    );

    const invoiceTemplate = getInvoiceTemplateParams(
      data as InvoiceMessage,
      sellerName
    );

    const paymentTempate = getPaymentTemplateParams(
      data as PaymentMessage,
      sellerName,
      channelName || '',
      media?.[0]?.cUrl
    );

    const listTemplate = getListTemplateParams(data);
    const campaignTemplate = getCampaignParams(data);

    const TemplateParamsMap = {
      ...orderTemplates,
      ...invoiceTemplate,
      ...paymentTempate,
      ...listTemplate,
      ...campaignTemplate,
      media: [],
      unknown: [],
    } as Record<TemplateKeys, TemplateParams>;

    if (templateName === 'media') {
      return { template: getMediaTemplateFromObject(media, text), buttons: [] };
    } else if (templateName === 'unknown' && !isEmpty(text)) {
      return { template: getUnknownTemplate(text), buttons: [] };
    }

    if (templateName) {
      const params = TemplateParamsMap[templateName];
      const components = TemplateComponentsMap[templateName];
      const buttons = getButtons(templateName);

      return {
        template: {
          [templateName]: { params, components },
        },
        buttons,
      };
    }
  }
  if (media.length > 0) {
    return { template: getMediaTemplateFromObject(media, text), buttons: [] };
  }
  return { template: getUnknownTemplate(text), buttons: [] };
};
