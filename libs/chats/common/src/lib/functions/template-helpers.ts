import {
  MessageAction,
  messageTemplateSchema,
  MessageType,
  MsgTemplate,
  templateSchemaV2,
  templateSchemaV3,
  transformSchemaV2toV1,
  transformSchemaV3toV1,
} from '@zonofi/common';
import {
  BannerTypeKeys,
  OrderSubTag,
  PaymentSubTag,
  SupportSubTag,
  TemplateKeys,
} from '../types';
import { DocumentRequest } from '@zonofi/seller-rtk-store';
import i18next from 'i18next';

export const getValidTemplate = (
  template: MsgTemplate,
  templateName?: TemplateKeys
): MsgTemplate => {
  let result: MsgTemplate = template;
  if (messageTemplateSchema.safeParse(template).success) {
    result = template;
  } else if (templateSchemaV2.safeParse(template).success) {
    result = transformSchemaV2toV1.parse(template) as MsgTemplate;
  } else if (templateSchemaV3.safeParse(template).success) {
    result = transformSchemaV3toV1.parse(template) as MsgTemplate;
  }
  if (templateName) {
    result = Object.fromEntries(
      Object.entries(result).map(([k, v]) => [templateName ?? k, v])
    );
  }
  return result;
};

export const generateMediaParams = (
  type: MessageType,
  data: any,
  mimeType: 'image' | 'document'
): Omit<DocumentRequest, 'workspaceId'> | undefined => {
  if (type === MessageType.INVOICE) {
    return {
      documentType: 'invoice',
      entityId: data?.invoiceId || data?.id,
      mimeType: mimeType === 'image' ? 'image/*' : 'application/pdf',
      subType: 'official',
    };
  }
  // if (
  //   type === MessageType.PAYMENT &&
  //   data?.status === 'sendPaymentRequest' &&
  //   data?.invoice?.upiAccount
  // ) {
  //   return {
  //     documentType: 'payment',
  //     entityId: data.invoice.upiAccount?.id || '',
  //     mimeType: 'image/*',
  //     subType: 'qr_code',
  //     sequenceNo: 1,
  //   };
  // }
  if (type === MessageType.DISPATCH) {
    return {
      documentType: 'dispatch',
      entityId: data?.dispatchId || data?.id,
      mimeType: mimeType === 'image' ? 'image/*' : 'application/pdf',
      subType: 'courier_receipt',
    };
  }
  return undefined;
};

export const getMessageActionsData = (
  actions: MessageAction,
  type: string
): Record<string, string> => {
  const userActions = actions?.[type] || {};

  const data = Object.entries(userActions).map(([key, value]) => {
    const timetoken = value?.[0]?.actionTimetoken as string;
    return [key, timetoken];
  });
  const sortedData = data.sort((a, b) => Number(b[1]) - Number(a[1]));
  return Object.fromEntries(sortedData);
};

export const getCampaignStatus = (
  type: TemplateKeys,
  actions: Record<string, string>
): { type: BannerTypeKeys; timetoken: string; text: string } | null => {
  if (type === 'campaign') {
    if ('Approved' in actions) {
      return {
        type: 'order_approved',
        timetoken: actions['Approved'],
        text: i18next.t('chats:VIEW_ORDER'),
      };
    }
    if ('SubmittedByCustomer' in actions) {
      return {
        type: 'order_submitted',
        timetoken: actions['SubmittedByCustomer'],
        text: i18next.t('chats:ACCEPT_ORDER'),
      };
    }
    if ('AddingItems' in actions) {
      return {
        type: 'order_draft',
        timetoken: actions['AddingItems'],
        text: i18next.t('chats:CHECKOUT_ORDER'),
      };
    }
    if ('EX_MESSAGE_ENGAGED' in actions || 'MESSAGE_ENGAGED' in actions) {
      return {
        type: 'engaged',
        timetoken: actions['EX_MESSAGE_ENGAGED'] || actions['MESSAGE_ENGAGED'],
        text: i18next.t('chats:CONVERT_CREATE_ORDER'),
      };
    }
    if ('EX_MESSAGE_SEEN' in actions || 'MESSAGE_SEEN' in actions) {
      return {
        type: 'impression',
        timetoken: actions['EX_MESSAGE_SEEN'] || actions['MESSAGE_SEEN'],
        text: i18next.t('chats:ENGAGE_CREATE_ORDER'),
      };
    }
  }
  return null;
};

export function isOrderSubTag(item: string): item is OrderSubTag {
  return Object.values(OrderSubTag).includes(item as OrderSubTag);
}

export function isPaymentSubTag(item: string): item is PaymentSubTag {
  return Object.values(PaymentSubTag).includes(item as PaymentSubTag);
}

export function isSupportSubTag(item: string): item is SupportSubTag {
  return Object.values(SupportSubTag).includes(item as SupportSubTag);
}

export const getMessageTagColor = (tag: string): string => {
  const isOrderTag = isOrderSubTag(tag);
  const isPaymentTag = isPaymentSubTag(tag);
  if (tag === '' || tag === null) return 'transparent';
  if (isOrderTag) return '#DD360C';
  if (isPaymentTag) return '#2ABB7F';
  return '#8C8C8C';
};
