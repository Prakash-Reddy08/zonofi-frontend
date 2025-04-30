import {
  MessageAction,
  messageTemplateSchema,
  MsgTemplate,
  templateSchemaV2,
  templateSchemaV3,
  transformSchemaV2toV1,
  transformSchemaV3toV1,
} from '@zonofi/common';
import Strings from '@zonofi/locales/en.json'; // Adjust the import path if necessary
import {
  BannerTypeKeys,
  OrderSubTag,
  PaymentSubTag,
  SupportSubTag,
  TemplateKeys,
} from '../types';

export const getValidTemplate = (
  template: MsgTemplate,
  mediaLink?: string,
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
  if (mediaLink) result = replaceLinkInTemplate(result, mediaLink);
  if (templateName) {
    result = Object.fromEntries(
      Object.entries(result).map(([k, v]) => [templateName ?? k, v])
    );
  }
  return result;
};

const replaceLinkInTemplate = (
  template: MsgTemplate,
  link?: string
): MsgTemplate => {
  // Create a new template object by mapping over its values
  const newTemplate = Object.fromEntries(
    Object.entries(template).map(([key, templateItem]) => {
      const newParams = templateItem.params.map((param) => {
        const newParameters = param.parameters?.map((parameter) => {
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
        text: Strings.VIEW_ORDER,
      };
    }
    if ('SubmittedByCustomer' in actions) {
      return {
        type: 'order_submitted',
        timetoken: actions['SubmittedByCustomer'],
        text: Strings.ACCEPT_ORDER,
      };
    }
    if ('AddingItems' in actions) {
      return {
        type: 'order_draft',
        timetoken: actions['AddingItems'],
        text: Strings.CHECKOUT_ORDER,
      };
    }
    if ('EX_MESSAGE_ENGAGED' in actions || 'MESSAGE_ENGAGED' in actions) {
      return {
        type: 'engaged',
        timetoken: actions['EX_MESSAGE_ENGAGED'] || actions['MESSAGE_ENGAGED'],
        text: Strings.CONVERT_CREATE_ORDER,
      };
    }
    if ('EX_MESSAGE_SEEN' in actions || 'MESSAGE_SEEN' in actions) {
      return {
        type: 'impression',
        timetoken: actions['EX_MESSAGE_SEEN'] || actions['MESSAGE_SEEN'],
        text: Strings.ENGAGE_CREATE_ORDER,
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
