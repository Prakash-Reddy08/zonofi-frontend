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
  getUserPermissions,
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
  isWeb,
  noIntentTemplateSchema,
  NoIntentTemplate,
  textSchema,
  CampaignMessage,
  interactiveSchema,
  WhatsAppInteractive,
  TemplateComponent,
  TemplateParameters,
} from '@zonofi/common';
import moment from 'moment';
import { isArray, isEmpty, isUndefined } from 'lodash';
import { TemplateButtonKeys, TemplateKeys } from '../types';
import { TemplateComponentsMap, TemplateTypeButtonsMap } from '../constants';
import {
  getCampaignStatus,
  getMessageActionsData,
  getValidTemplate,
} from '../functions';

interface TemplateButtons {
  text: string;
  onPress: () => void;
  color?: string;
  condition: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  permissions: string[];
}

interface ButtonPayload {
  customerId: string;
  entityId?: string;
  suggestions?: string[];
  status?: string;
  orderType?: string;
}

const onButtonPress = (
  type: string,
  props: MessageEnvelope | ButtonPayload
) => {
  if ((Object.values(ChatActionType) as string[]).includes(type)) {
    const payload = props as ButtonPayload;
    const { customerId, entityId, suggestions, status } = payload;
    dispatch(
      updateChatActionDrawer({
        open: true,
        type: type as ChatActionType,
        customerId,
        entityId,
        orderStatus: status,
        suggestions,
      })
    );
  }
  // else {
  const payload = props as MessageEnvelope;
  dispatch(
    updateSelectedMessage({
      action: type as MessageActionType,
      envelope: payload,
      isLoading: true,
    })
  );
  // }
};

const TemplateButtonsMap = (
  isDistrbutor: boolean,
  props: MessageEnvelope | ButtonPayload,
  isLoading?: boolean,
  buttonText?: string
): Record<TemplateButtonKeys, TemplateButtons> => ({
  view_order: {
    text: buttonText || 'View Order',
    onPress: () => {
      if (isWeb()) {
        onButtonPress('view_order', props);
      } else {
        onButtonPress(ChatActionType.VIEW_ORDER, props);
      }
    },
    // onButtonPress(
    //   (props as ButtonPayload)?.status === 'SubmittedByCustomer' &&
    //     (props as ButtonPayload)?.orderType !== OrderImportSourceEnum.MANUAL
    //     ? ChatActionType.CREATE_ORDER
    //     : ChatActionType.VIEW_ORDER,
    //   props
    // ),
    condition: isWeb() || Object.values(props as ButtonPayload).every((x) => x),
    permissions: [],
  },
  upload_invoice: {
    text: 'Upload Invoice',
    onPress: () => onButtonPress(ChatActionType.CREATE_INVOICE, props),
    condition: !isDistrbutor,
    permissions: [],
  },
  view_campaign: {
    text: 'View Campaign',
    onPress: () => onButtonPress(ChatActionType.VIEW_CAMPAIGN, props),
    condition: !isDistrbutor,
    permissions: [],
  },
  create_order: {
    text: buttonText || 'Create Order',
    onPress: () =>
      onButtonPress(
        ChatActionType.CREATE_ORDER,
        // isWeb() ? ChatActionType.SEND_ORDERS : ChatActionType.CREATE_ORDER,
        props
      ),
    condition: !isDistrbutor,
    permissions: [],
  },
  view_invoice: {
    text: 'View Invoice',
    onPress: () => onButtonPress(ChatActionType.VIEW_INVOICE, props),
    condition: true,
    permissions: [],
  },
  download_invoice: {
    text: 'Download Invoice',
    onPress: () => onButtonPress('download_invoice', props),
    condition: true,
    isLoading: isLoading,
    permissions: [],
  },
  accept_payment: {
    text: 'Review and Accept Payment',
    onPress: () => onButtonPress(ChatActionType.ACCEPT_PAYMENT, props),
    condition: !isDistrbutor && isWeb(),
    disabled: Object.keys((props as MessageEnvelope).actions || {}).some((x) =>
      ['accpetPayment', 'rejectPayment'].includes(x)
    ),
    permissions: ['payments_write'],
  },
  confirm_payment: {
    text: 'Confirm Payment Received',
    onPress: () => onButtonPress('accept_payment', props),
    condition: !isDistrbutor && !isWeb(),
    disabled: Object.keys((props as MessageEnvelope).actions || {}).some((x) =>
      ['confirmPayment', 'rejectPayment'].includes(x)
    ),
    permissions: ['payments_write'],
  },
  reject_payment: {
    text: 'Payment Not Received',
    onPress: () => onButtonPress('reject_payment', props),
    color: '#EA0500',
    condition: !isDistrbutor,
    disabled: Object.keys((props as MessageEnvelope).actions || {}).some((x) =>
      ['confirmPayment', 'rejectPayment'].includes(x)
    ),
    permissions: ['payments_write'],
  },
  review_invoice: {
    text: 'Review Invoices',
    onPress: () => onButtonPress(ChatActionType.REVIEW_PAYMENT_INVOICE, props),
    condition: isWeb(),
    permissions: [],
  },
  view_dispatch: {
    text: 'View Dispatch',
    onPress: () => onButtonPress(ChatActionType.VIEW_DISPATCH_NOTE, props),
    condition: true,
    permissions: [],
  },
});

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

  const captionValue = (media: Media[]) => {
    const caption = media.find(({ caption }) => caption)?.caption;
    return caption;
  };

  return {
    media: {
      params: mediaParams,
      components: [
        ...mediaComponents,
        { type: 'BODY', text: captionValue(media) || text },
      ],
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
    invoice: [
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

const getTemplateKey = (
  status: string,
  templateName?: string
): TemplateKeys | undefined => {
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
      return 'invoice';
    case 'requestwithinvoice':
      return 'payment_request_with_invoices';
    case 'requestwithoutinvoice':
      return 'payment_request_with_amount';
    case 'snt':
      return 'payment_received';
    case MessageType.INVOICE_LIST.toLowerCase():
      return 'invoice_list';
    case MessageType.CAMPAIGN.toLowerCase():
      return 'campaign';
    case MessageType.DISPATCH.toLowerCase():
      return 'dispatch';
    case MessageType.FORWARD.toLowerCase():
    case MessageType.ISSUE.toLowerCase():
      return 'media';
    default:
      if (templateName?.includes('campaign')) return 'campaign';
      if (templateName?.includes('order')) return 'new_order_created';
      return undefined;
  }
};

const getInteractiveTemplate = (template: WhatsAppInteractive): MsgTemplate => {
  const { body, header, footer } = template || {};
  const { text = '' } = body || {};
  const { text: footerText = '' } = footer || {};
  const textComponent = { type: 'BODY', text: `${text}\n\n${footerText}` };
  const headerComponent = {
    type: 'HEADER',
    format: 'IMAGE',
  } as TemplateComponent;
  const components: TemplateComponents = [];
  const params: TemplateParams = [];
  if (header) components.push(headerComponent);
  params.push({
    type: 'header',
    parameters: [header as TemplateParameters],
  });
  if (textComponent) components.push(textComponent);
  return {
    interative: {
      params: params,
      components: components,
    },
  };
};

const updateTemplateTypeButtonsMap = (
  map: Record<TemplateKeys, TemplateButtonKeys[]>,
  type: TemplateKeys,
  value: TemplateButtonKeys[]
): Record<TemplateKeys, TemplateButtonKeys[]> => {
  map[type] = value;
  return map;
};

export const useGetTemplateFromData = (
  envelope: MessageEnvelope
): { template: MsgTemplate; buttons: TemplateButtons[] } => {
  const { message, channel: channelId, actions } = envelope || {};

  const {
    template: originalTemplate = {},
    text: msgText = '',
    data,
    type: mType,
    media = [],
    inviteId,
    sType,
    intent,
  } = message || {};
  const loggedInUserType = useGetLoggedInUserType();
  const workspace = getWorkspace(store.getState());
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const { action, isLoading } = useAppSelector(getSelectedMessage) || {};
  const channel = getAllChannelsAndThreads(store.getState())[channelId];
  const userPermissions = useAppSelector(getUserPermissions);
  const { channelName, customerId } = channel || {};

  const text = textSchema.safeParse(msgText).success ? msgText : '';
  const msgData = data as any;
  const msgCustomerId = msgData?.inviteId || inviteId || customerId || '';
  const type =
    (mType === MessageType.TYPEBOT
      ? intent
      : mType === MessageType.ISSUE
      ? sType || mType
      : mType) || MessageType.TEXT;

  const userStatusMap = getMessageActionsData(actions, 'status');
  const orderStatusMap = getMessageActionsData(actions, 'orderStatus');
  const actionOrderId = Object.keys(actions?.['orderId'] || {})[0];
  const statusMap = { ...orderStatusMap, ...userStatusMap };

  const buttonPropsMap: Record<
    TemplateButtonKeys,
    MessageEnvelope | ButtonPayload
  > = {
    view_order: isWeb()
      ? envelope
      : {
          customerId: msgCustomerId,
          entityId:
            actionOrderId ||
            (msgData?.orderType === OrderImportSourceEnum.MANUAL
              ? String(msgData?.orderId)
              : msgData?.poFileId || msgData?.poNumber),
          status: msgData?.status,
          orderType: msgData?.orderType,
        },
    upload_invoice: {
      customerId: msgCustomerId,
      entityId: String(msgData?.orderId),
    },
    view_invoice: {
      customerId: msgCustomerId,
      entityId: msgData?.invoiceId,
    },
    view_campaign: {
      customerId: msgCustomerId,
      entityId: msgData?.id,
    },
    create_order: {
      customerId: msgCustomerId,
      entityId: msgData?.id || message?.campaignId,
    },
    download_invoice: envelope,
    accept_payment: {
      customerId: msgCustomerId,
      entityId: msgData?.paymentTransactionId,
    },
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

  let ButtonsTypeMap = { ...TemplateTypeButtonsMap };
  if (actionOrderId) {
    ButtonsTypeMap = updateTemplateTypeButtonsMap(ButtonsTypeMap, 'campaign', [
      'view_campaign',
      'view_order',
    ]);
  }

  const getButtons = (templateName: string) => {
    if (templateName in ButtonsTypeMap) {
      const tmpName = templateName as TemplateKeys;
      const buttons = ButtonsTypeMap[tmpName].map(
        (x) =>
          TemplateButtonsMap(
            loggedInUserType === 'distributor',
            buttonPropsMap[x],
            action === x && isLoading,
            getCampaignStatus(tmpName, statusMap)?.text
          )[x]
      );
      return buttons.filter(
        ({ permissions, condition }) =>
          condition &&
          (permissions.some((item) => userPermissions.includes(item)) ||
            permissions.length === 0)
      );
    }
    return [];
  };

  const msgType = !isUndefined(msgData)
    ? msgData.isModified && msgData.status?.toLowerCase()?.includes('submitted')
      ? 'Modified'
      : msgData.status === 'sendPaymentRequest'
      ? isArray(msgData.invoice)
        ? 'requestWithInvoice'
        : 'requestWithoutInvoice'
      : msgData.status &&
        [MessageType.PAYMENT, MessageType.ORDER].includes(type)
      ? msgData.status?.toLowerCase()
      : type?.toLowerCase()
    : type?.toLowerCase();
  const tmpName: string | undefined =
    Object.keys(originalTemplate)?.length === 1
      ? Object.keys(originalTemplate)?.[0]
      : originalTemplate?.name || undefined;
  const templateName = msgType ? getTemplateKey(msgType, tmpName) : undefined;
  console.log('templateName', templateName, envelope?.timetoken, type, tmpName, originalTemplate);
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
      console.log('noIntentTemplateSchema', envelope?.timetoken);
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
      mediaLink,
      templateName
    );
    if (messageTemplateSchema.safeParse(template).success) {
      const curr = templateName ?? Object.keys(template)?.[0];
      const buttons = getButtons(curr);
      console.log('messageTemplateSchema', envelope?.timetoken);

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
      console.log('templateParams', envelope?.timetoken);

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
