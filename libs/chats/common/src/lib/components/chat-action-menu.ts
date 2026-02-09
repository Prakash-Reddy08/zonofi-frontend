import { ChatActionType, colors, isWeb } from '@zonofi/common';
import {
  useGetLoggedInUserType,
  getUserData,
  store,
  dispatch,
  updateChatActionDrawer,
  ChannelTypeEnum,
  TrackEventType,
  updateActionToastData,
  MultiToastType,
  getChannelById,
  GroupSubTypeEnum,
  updateSelectedCustomerDetails,
} from '@zonofi/seller-rtk-store';
import { i18nService } from '@zonofi/i18n';

export type ChatActions =
  | 'image'
  | 'camera'
  | 'file'
  | 'media'
  | 'createOrder'
  | 'uploadInvoice'
  | 'uploadPayment'
  | 'invoice'
  | 'paymentRequest'
  | 'template'
  | 'ledger'
  | 'campaign'
  | 'bot'
  | 'priceList'
  | 'dispatch'
  | 'sendDispatch'
  | 'sendOrderReceipt'
  | 'sendPaymentReceipt'
  | 'createCustomer'
  | 'checkout';

interface ChatActionOptions {
  title: string;
  icon: string;
  onPress: () => void;
  color: string;
  disabled?: boolean;
  hideInMobile?: boolean;
  hideInWeb?: boolean;
  eventType?: TrackEventType;
}

export interface ChatActionItems extends ChatActionOptions {
  id: ChatActions;
}

interface ChatActionsProps {
  channelId: string;
  inputDisabled?: boolean;
  actionEvents: Partial<Record<ChatActions, () => void>>;
  onCustomerLocked?: () => void;
  treatAsCustomer?: boolean;
}

export const useGetChatActions = (
  props: ChatActionsProps
): ChatActionItems[] => {
  const {
    channelId,
    inputDisabled = false,
    actionEvents,
    onCustomerLocked = () => {},
    treatAsCustomer = false,
  } = props;
  const loggedInUser = useGetLoggedInUserType();
  const user = getUserData(store.getState());
  const isMember = user?.workspaceRoles?.[0] === 'member';
  const currentChannel = getChannelById(channelId)(store.getState());
  const {
    type,
    customerId = '',
    customerName = '',
    isLockedCustomer,
    channelName,
    channelSubType,
  } = currentChannel || {};
  const isGroup = type === ChannelTypeEnum.GROUPTHREAD;
  const isIssue = type === ChannelTypeEnum.ISSUETHREAD;

  const actionPress = (type: ChatActionType) => {
    if (isLockedCustomer && type === ChatActionType.CREATE_ORDER) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'Error',
          description: `${channelName} is Locked`,
          type: MultiToastType.ERROR,
        })
      );
      return;
    }
    dispatch(
      updateChatActionDrawer({
        open: true,
        type,
        customerId: isGroup
          ? channelSubType === GroupSubTypeEnum.CUST && customerId
            ? customerId
            : ''
          : customerId,
        openCustomerSelectionDrawer:
          isGroup && !(channelSubType === GroupSubTypeEnum.CUST && customerId)
            ? true
            : false,
      })
    );
    if (channelSubType === GroupSubTypeEnum.CUST) {
      dispatch(
        updateSelectedCustomerDetails({
          id: customerId || '',
          name: customerName || '',
        })
      );
    }
  };

  const CHAT_ACTION_BUTTONS: Partial<Record<ChatActions, ChatActionOptions>> = {
    media: {
      title: i18nService.t('chats:UPLOAD_MEDIA'),
      icon: 'UploadArrow',
      onPress: actionEvents?.media || (() => {}),
      color: colors.gainsboro,
    },
    image: {
      title: i18nService.t('chats:PHOTOS'),
      icon: 'Photos',
      onPress: actionEvents?.image || (() => {}),
      color: colors.aquaMist,
      eventType: TrackEventType.ADD_PHOTO,
    },
    camera: {
      title: i18nService.t('chats:CAMERA'),
      icon: 'Camera',
      onPress: actionEvents?.camera || (() => {}),
      color: colors.cloudedPearl,
      eventType: TrackEventType.ADD_CAMERA,
    },
    file: {
      title: i18nService.t('chats:FILES'),
      icon: 'Files',
      onPress: actionEvents?.file || (() => {}),
      color: colors.cerulean,
      eventType: TrackEventType.ADD_FILES,
    },
    checkout: {
      title: i18nService.t('chats:CHECK_OUT'),
      icon: 'GreenTickCheckIn',
      onPress: actionEvents?.checkout || (() => {}),
      color: colors.lavender,
      hideInWeb: true,
      hideInMobile: loggedInUser !== 'sales',
    },
    createOrder: {
      title: i18nService.t('chats:CREATE_ORDER'),
      icon: 'CreateOrder',
      onPress:
        actionEvents?.createOrder ||
        (() =>
          actionPress(
            isWeb() ? ChatActionType.CREATE_ORDER : ChatActionType.SEND_ORDERS
          )),
      color: colors.azureishWhite,
      disabled: isMember,
      eventType: TrackEventType.CLICKS_CREATE_ORDER,
    },
    createCustomer: {
      title: i18nService.t('chats:CREATE_CUSTOMER'),
      icon: 'CreateCustomer',
      onPress:
        actionEvents?.createCustomer ||
        (() => actionPress(ChatActionType.CREATE_CUSTOMER)),
      color: colors.azureishWhite,
      hideInWeb: true,
      hideInMobile: true,
    },
    uploadInvoice: {
      title: i18nService.t('chats:UPLOAD_INVOICE'),
      icon: 'UploadInvoice',
      onPress: () => actionPress(ChatActionType.CREATE_INVOICE_ACTION),
      color: colors.sereneBlue,
      eventType: TrackEventType.UPLOAD_INVOICE,
      disabled: isMember,
    },
    dispatch: {
      title: isWeb()
        ? i18nService.t('chats:UPLOAD_DISPATCH_NOTE')
        : i18nService.t('chats:UPLOAD_DISPATCH'),
      icon: 'Dispatch',
      onPress:
        actionEvents.dispatch ||
        (() => actionPress(ChatActionType.CREATE_DISPATCH_NOTES)),
      color: colors.veryPaleOrange,
      disabled: isMember,
    },
    sendDispatch: {
      title: i18nService.t('chats:SEND_DISPATCH_NOTE'),
      icon: 'DispatchNote',
      onPress: () => actionPress(ChatActionType.SEND_DISPATCH_NOTES),
      color: colors.buttermilk,
      disabled: isMember,
    },
    sendOrderReceipt: {
      title: i18nService.t('chats:SEND_ORDER_RECEIPT'),
      icon: 'OrderReceipt',
      onPress: () => actionPress(ChatActionType.SEND_ORDER_RECEIPT),
      color: colors.lavender,
      disabled: isMember,
    },
    sendPaymentReceipt: {
      title: i18nService.t('chats:SEND_PAYMENT_RECEIPT'),
      icon: 'PaymentReceipt',
      onPress: () => actionPress(ChatActionType.SEND_PAYMENT_RECEIPT),
      color: colors.softCyan,
      disabled: isMember,
    },
    invoice: {
      title: i18nService.t('chats:SEND_INVOICES'),
      icon: 'Invoice',
      onPress: () => actionPress(ChatActionType.SEND_INVOICES),
      color: colors.pinkLace,
      disabled: isMember,
    },
    template: {
      title: i18nService.t('chats:SEND_TEMPLATE'),
      icon: 'Template',
      onPress: () => actionPress(ChatActionType.SEND_TEMPLATE),
      color: colors.paleSpringBud,
      disabled: isMember,
      hideInMobile: true,
    },
    ledger: {
      title: i18nService.t('chats:SEND_LEDGER'),
      icon: 'Ledger',
      onPress: () => {
        if (isLockedCustomer) {
          onCustomerLocked();
        } else {
          actionPress(ChatActionType.SEND_LEDGER);
        }
      },
      color: colors.mistyRose,
      disabled: isMember,
      eventType: TrackEventType.SEND_LEDGER,
      hideInWeb: false,
    },
    paymentRequest: {
      title: i18nService.t('chats:SEND_PAYMENT_REQUEST'),
      icon: 'Payment',
      onPress: () => actionPress(ChatActionType.SEND_PAYMENT_REQUEST),
      color: colors.lemonChiffon,
      disabled: isMember,
      eventType: TrackEventType.SEND_PAYMENT_REQUEST,
    },
    campaign: {
      title: i18nService.t('chats:SEND_CAMPAIGN'),
      icon: 'Campaign',
      onPress: () => actionPress(ChatActionType.SEND_CAMPAIGNS),
      color: colors.azureishWhite,
      disabled: isMember,
      eventType: TrackEventType.CLICKS_CAMPAIGN,
      hideInWeb: true,
    },

    bot: {
      title: 'Trigger Bot',
      icon: 'Bot',
      onPress: () => actionPress(ChatActionType.TRIGGER_BOT),
      color: colors.azureishWhite,
      disabled: isMember,
      eventType: TrackEventType.CLICKS_BOT,
      hideInMobile: true,
    },

    uploadPayment: {
      title: isWeb()
        ? i18nService.t('chats:UPLOAD_PAYMENT')
        : i18nService.t('chats:COLLECT_PAYMENT'),
      icon: isWeb() ? 'Payment' : 'CollectPayment',
      onPress:
        actionEvents?.uploadPayment ||
        (() => actionPress(ChatActionType.UPLOAD_PAYMENT)),
      color: colors.sereneBlue,
      disabled: isMember,
      eventType: TrackEventType.UPLOAD_PAYMENT,
    },
  };

  const MEDIA_ACTIONS = Object.entries(CHAT_ACTION_BUTTONS)
    .filter(([k]) =>
      (isWeb() ? ['media'] : ['image', 'camera', 'file']).includes(k)
    )
    .map(([k, v]) => ({ ...v, id: k as ChatActions }));

  const OTHER_ACTIONS = Object.entries(CHAT_ACTION_BUTTONS)
    .filter(([k]) => !['image', 'camera', 'file', 'media'].includes(k))
    .map(([k, v]) => ({ ...v, id: k as ChatActions }));

  if (inputDisabled) {
    const templateItem: ChatActionItems = {
      ...(CHAT_ACTION_BUTTONS['template'] as ChatActionOptions),
      id: 'template',
    };
    return [templateItem];
  } else if (loggedInUser === 'distributor') {
    return MEDIA_ACTIONS;
  }
  // else if (
  //   isGroup &&
  //   !treatAsCustomer &&
  //   channelSubType !== GroupSubTypeEnum.CUST
  // ) {
  //   const reqActions = Object.entries(CHAT_ACTION_BUTTONS)
  //     .filter(([k]) =>
  //       [
  //         'invoice',
  //         'ledger',
  //         'template',
  //         'sendDispatch',
  //         'sendOrderReceipt',
  //         'sendPaymentReceipt',
  //       ].includes(k)
  //     )
  //     .map(([k, v]) => ({ ...v, id: k as ChatActions }));
  //   return [...reqActions, ...MEDIA_ACTIONS];
  // }
  else if (isIssue) {
    const reqIssueAction = Object.entries(CHAT_ACTION_BUTTONS)
      .filter(([k]) =>
        [
          'invoice',
          'ledger',
          'paymentRequest',
          'sendDispatch',
          'sendOrderReceipt',
          'sendPaymentReceipt',
        ].includes(k)
      )
      .map(([k, v]) => ({ ...v, id: k as ChatActions }));
    return [...reqIssueAction, ...MEDIA_ACTIONS];
  } else {
    return [...OTHER_ACTIONS, ...MEDIA_ACTIONS];
  }
};
