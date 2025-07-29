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
  getUserPermissions,
  getChannelById,
} from '@zonofi/seller-rtk-store';
import {
  InvoiceMessage,
  OrderMessage,
  PaymentMessage,
  MsgTemplate,
  messageTemplateSchema,
  TemplateParams,
  templateParams,
  MessageType,
  ChatActionType,
  MessageEnvelope,
  MessageActionType,
  PaymentInvoiceData,
  invoiceArraySchema,
  isWeb,
  noIntentTemplateSchema,
  NoIntentTemplate,
  textSchema,
  interactiveSchema,
  WhatsAppInteractive,
  listActionSchema,
  InteractiveListAction,
  buttonsActionSchema,
  InteractiveButtonAction,
  ctaUrlSchema,
  InteractiveCtaUrlAction,
  flowActionSchema,
  InteractiveFlowAction,
} from '@zonofi/common';
import { isArray, isEmpty, isNull, isUndefined } from 'lodash';
import {
  TemplateButtonKeys,
  TemplateButtonTypeEnum,
  TemplateKeys,
} from '../types';
import { TemplateComponentsMap, TemplateTypeButtonsMap } from '../constants';
import {
  getCampaignParams,
  getCampaignStatus,
  getInteractiveTemplate,
  getInvoiceTemplateParams,
  getListTemplateParams,
  getMediaTemplateFromObject,
  getMessageActionsData,
  getNoIntentTemplate,
  getOrderTemplateParams,
  getPaymentTemplateParams,
  getTemplateKey,
  getTextTemplate,
  getUnknownTemplate,
  getValidTemplate,
  replacePlaceholders,
} from '../functions';

interface MenuItem {
  title: string;
  description: string;
}
interface TemplateButtons {
  type: TemplateButtonTypeEnum;
  text: string;
  onPress: () => void;
  color?: string;
  condition: boolean;
  isLoading?: boolean;
  disabled?: boolean;
  permissions: string[];
  navigateTo?: string;
  menuItems?: MenuItem[];
}

interface ButtonPayload {
  customerId: string;
  entityId?: string;
  suggestions?: string[];
  status?: string;
  orderType?: string;
  formAnswerId?: string;
}

const onButtonPress = (
  type: string,
  props: MessageEnvelope | ButtonPayload
) => {
  if ((Object.values(ChatActionType) as string[]).includes(type)) {
    const payload = props as ButtonPayload;
    const { customerId, entityId, suggestions, status, formAnswerId } = payload;
    dispatch(
      updateChatActionDrawer({
        open: true,
        type: type as ChatActionType,
        customerId,
        entityId,
        orderStatus: status,
        suggestions,
        formAnswerId,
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
): Record<TemplateButtonKeys, Omit<TemplateButtons, 'type'>> => ({
  view_order: {
    text: buttonText || 'View Order',
    onPress: () => {
      if (isWeb()) {
        onButtonPress('view_order', props);
      } else {
        onButtonPress(ChatActionType.VIEW_ORDER, props);
      }
    },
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
    onPress: () => onButtonPress(ChatActionType.CREATE_ORDER, props),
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
    text: 'Review & Confirm Payment',
    onPress: () =>
      onButtonPress(ChatActionType.REVIEW_AND_ACCEPT_PAYMENT, props),
    condition: !isDistrbutor,
    disabled: Object.keys((props as MessageEnvelope).actions || {}).some((x) =>
      ['accpetPayment', 'rejectPayment'].includes(x)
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
    condition: true,
    permissions: [],
  },
  view_dispatch: {
    text: 'View Dispatch',
    onPress: () => onButtonPress(ChatActionType.VIEW_DISPATCH_NOTE, props),
    condition: true,
    permissions: [],
  },
  view_survey_response: {
    text: 'View Response',
    onPress: () => onButtonPress(ChatActionType.SURVAY_FORM_ANSWERS, props),
    condition: isWeb() && Object.values(props as ButtonPayload).every((x) => x),
    permissions: [],
  },
});

const updateTemplateTypeButtonsMap = (
  map: Record<TemplateKeys, TemplateButtonKeys[]>,
  type: TemplateKeys,
  value: TemplateButtonKeys[]
): Record<TemplateKeys, TemplateButtonKeys[]> => {
  map[type] = value;
  return map;
};

const getButtonsFromTemplate = (
  msgTemplate: MsgTemplate
): TemplateButtons[] => {
  const template = Object.values(msgTemplate)?.[0] || {};
  const { components = [], params = [] } = template || {};
  const btnComponents =
    components.find((x) => x.type.toLowerCase() === 'buttons')?.buttons || [];
  const btnParams = params.filter((x) => x.type.toLowerCase() === 'button');
  const buttons: TemplateButtons[] = btnComponents.map(
    ({ text, url }, index) => {
      const btnParameters = btnParams?.[index];
      const btnType =
        btnParameters?.sub_type === 'URL'
          ? TemplateButtonTypeEnum.URL
          : TemplateButtonTypeEnum.QUICK_REPLY;
      const navigateTo = url
        ? replacePlaceholders(url, [btnParameters?.parameters?.[0]?.text || ''])
        : undefined;
      return {
        text: text,
        type: btnType,
        condition: true,
        permissions: [],
        onPress: () => {},
        disabled: btnType === TemplateButtonTypeEnum.QUICK_REPLY,
        navigateTo,
      } as TemplateButtons;
    }
  );
  return buttons;
};

const getButtonsFromInteractiveTemplate = (
  template: WhatsAppInteractive
): TemplateButtons[] => {
  const { action, type } = template || {};
  if (type === 'list' && listActionSchema.safeParse(action).success) {
    const listAction = action as InteractiveListAction;
    const button: TemplateButtons = {
      text: listAction.button || '',
      type: TemplateButtonTypeEnum.INTERACTIVE,
      condition: true,
      permissions: [],
      onPress: () => {},
      disabled: true,
      menuItems: listAction.sections[0].rows.map(
        ({ title, description }) =>
          ({
            title,
            description,
          } as MenuItem)
      ),
    };
    return [button];
  } else if (
    type === 'button' &&
    buttonsActionSchema.safeParse(action).success
  ) {
    const buttonAction = action as InteractiveButtonAction;
    const buttons: TemplateButtons[] = buttonAction.buttons.map(
      ({ reply }) => ({
        text: reply.title || '',
        type: TemplateButtonTypeEnum.QUICK_REPLY,
        condition: true,
        permissions: [],
        onPress: () => {},
        disabled: true,
      })
    );
    return buttons;
  } else if (type === 'cta_url' && ctaUrlSchema.safeParse(action).success) {
    const ctaAction = action as InteractiveCtaUrlAction;
    const button: TemplateButtons = {
      text: ctaAction.parameters.display_text,
      type: TemplateButtonTypeEnum.URL,
      condition: true,
      permissions: [],
      onPress: () => {},
      navigateTo: ctaAction.parameters.url,
    };
    return [button];
  } else if (type === 'flow' && flowActionSchema.safeParse(action).success) {
    const flowAction = action as InteractiveFlowAction;
    const button: TemplateButtons = {
      text: flowAction.parameters.flow_cta,
      type: TemplateButtonTypeEnum.INTERACTIVE,
      condition: true,
      permissions: [],
      onPress: () => {},
      disabled: true,
    };
    return [button];
  }
  return [];
};

export const useGetTemplateFromData = (
  envelope: MessageEnvelope
): {
  template: MsgTemplate;
  buttons: TemplateButtons[];
  systemButtons: TemplateButtons[];
} => {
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
    fileUrl,
    formAnswerId,
    formId,
  } = message || {};
  const loggedInUserType = useGetLoggedInUserType();
  const workspace = getWorkspace(store.getState());
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const { action, isLoading } = useAppSelector(getSelectedMessage) || {};
  const channel = getChannelById(channelId)(store.getState());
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
        },
    upload_invoice: {
      customerId: msgCustomerId,
      entityId: String(msgData?.orderId),
    },
    view_invoice: {
      customerId: msgCustomerId,
      entityId: msgData?.invoiceId || msgData?.id,
    },
    view_campaign: {
      customerId: msgCustomerId,
      entityId: msgData?.id || msgData?.campaignId,
    },
    create_order: {
      customerId: msgCustomerId,
      entityId: msgData?.id || message?.campaignId,
    },
    download_invoice: envelope,
    accept_payment: {
      customerId: msgCustomerId,
      entityId: msgData?.paymentTransactionId || msgData?.id,
    },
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
    view_survey_response: {
      customerId: msgCustomerId,
      entityId: formId,
      formAnswerId,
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
      const buttons = ButtonsTypeMap[tmpName]
        .map(
          (x) =>
            TemplateButtonsMap(
              loggedInUserType === 'distributor',
              buttonPropsMap[x],
              action === x && isLoading,
              getCampaignStatus(tmpName, statusMap)?.text
            )[x]
        )
        .map((item) => ({ ...item, type: TemplateButtonTypeEnum.SYSTEM }));
      return buttons.filter(
        ({ permissions, condition }) =>
          condition &&
          (permissions.some((item) => userPermissions.includes(item)) ||
            permissions.length === 0)
      );
    }
    return [];
  };

  const hasMsgData = !isUndefined(msgData) && !isNull(msgData);

  const msgType = formId
    ? 'survey-form'
    : hasMsgData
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
  console.log(envelope?.timetoken, msgType, tmpName, templateName, msgData);
  if (type === MessageType.CHANNEL_UPDATE) {
    return { template: getTextTemplate(text), buttons: [], systemButtons: [] };
  } else if (type === MessageType.INTERACTIVE) {
    if (interactiveSchema.safeParse(originalTemplate).success) {
      return {
        template: getInteractiveTemplate(originalTemplate),
        buttons: getButtonsFromInteractiveTemplate(originalTemplate),
        systemButtons: templateName ? getButtons(templateName) : [],
      };
    } else {
      return {
        template: getUnknownTemplate(''),
        buttons: [],
        systemButtons: [],
      };
    }
  } else if (originalTemplate && !isEmpty(originalTemplate)) {
    if (noIntentTemplateSchema.safeParse(originalTemplate).success) {
      const currentTemplate = Object.entries(
        originalTemplate as NoIntentTemplate
      )?.[0];
      const { caption, filename, url } = currentTemplate?.[1] || {};
      const type = currentTemplate?.[0] === 'document' ? 'document' : 'image';
      const temp = getNoIntentTemplate(url, type, caption, filename);
      return { template: temp, buttons: [], systemButtons: [] };
    }
    const template = getValidTemplate(
      originalTemplate as MsgTemplate,
      templateName
    );
    if (messageTemplateSchema.safeParse(template).success) {
      const curr = templateName ?? Object.keys(template)?.[0];
      const templateButtons = getButtonsFromTemplate(template) || [];
      const buttons = getButtons(curr) || [];
      // console.log('messageTemplateSchema', envelope?.timetoken);

      return { template, buttons: templateButtons, systemButtons: buttons };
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
        buttons: [],
        systemButtons: buttons,
      };
    }
  }
  if (hasMsgData) {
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
      return {
        template: getMediaTemplateFromObject(media, text, fileUrl),
        buttons: [],
        systemButtons: [],
      };
    } else if (templateName === 'unknown' && !isEmpty(text)) {
      return {
        template: getUnknownTemplate(text),
        buttons: [],
        systemButtons: [],
      };
    }

    if (templateName) {
      const params = TemplateParamsMap[templateName];
      const components = TemplateComponentsMap[templateName];
      const buttons = getButtons(templateName);

      return {
        template: {
          [templateName]: { params, components },
        },
        buttons: [],
        systemButtons: buttons,
      };
    }
  }
  if (media.length > 0) {
    return {
      template: getMediaTemplateFromObject(media, text, fileUrl),
      buttons: [],
      systemButtons: templateName ? getButtons(templateName) : [],
    };
  }
  return {
    template: getUnknownTemplate(text),
    buttons: [],
    systemButtons: templateName ? getButtons(templateName) : [],
  };
};
