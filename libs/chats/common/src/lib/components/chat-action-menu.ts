import { ChatActionType, colors, isWeb } from '@zonofi/common';
import {
  useGetLoggedInUserType,
  getUserData,
  store,
  dispatch,
  updateChatActionDrawer,
  getAllChannelsAndThreads,
  ChannelTypeEnum,
  TrackEventType,
  updateActionToastData,
  MultiToastType,
} from '@zonofi/seller-rtk-store';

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
  | 'priceList'
  | 'dispatch'
  | 'collectPayment'
  | 'sendDispatch'
  | 'sendOrderReceipt'
  | 'sendPaymentReceipt'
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
}

export const useGetChatActions = (
  props: ChatActionsProps
): ChatActionItems[] => {
  const {
    channelId,
    inputDisabled = false,
    actionEvents,
    onCustomerLocked = () => {},
  } = props;
  const loggedInUser = useGetLoggedInUserType();
  const user = getUserData(store.getState());
  const isMember = user?.workspaceRoles?.[0] === 'member';
  const currentChannel = getAllChannelsAndThreads(store.getState())[channelId];
  const {
    type,
    customerId = '',
    isLockedCustomer,
    channelName,
  } = currentChannel || {};
  const isChannel = !type?.includes('TH');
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
        customerId,
      })
    );
  };

  const CHAT_ACTION_BUTTONS: Partial<Record<ChatActions, ChatActionOptions>> = {
    media: {
      title: 'Upload Media',
      icon: 'UploadArrow',
      onPress: actionEvents?.media || (() => {}),
      color: colors.gainsboro,
    },
    image: {
      title: 'Photos',
      icon: 'Photos',
      onPress: actionEvents?.image || (() => {}),
      color: colors.aquaMist,
      eventType: TrackEventType.ADD_PHOTO,
    },
    camera: {
      title: 'Camera',
      icon: 'Camera',
      onPress: actionEvents?.camera || (() => {}),
      color: colors.cloudedPearl,
      eventType: TrackEventType.ADD_CAMERA,
    },
    file: {
      title: 'Files',
      icon: 'Files',
      onPress: actionEvents?.file || (() => {}),
      color: colors.cerulean,
      eventType: TrackEventType.ADD_FILES,
    },
    checkout: {
      title: 'Check Out',
      icon: 'GreenTickCheckIn',
      onPress: actionEvents?.checkout || (() => {}),
      color: colors.lavender,
      hideInWeb: true,
      hideInMobile: loggedInUser !== 'sales',
    },
    createOrder: {
      title: 'Create Order',
      icon: 'CreateOrder',
      onPress: () =>
        actionPress(
          isWeb() ? ChatActionType.CREATE_ORDER : ChatActionType.SEND_ORDERS
        ),
      color: colors.azureishWhite,
      disabled: isMember,
      eventType: TrackEventType.CLICKS_CREATE_ORDER,
    },
    uploadInvoice: {
      title: 'Upload Invoice',
      icon: 'UploadInvoice',
      onPress: () => actionPress(ChatActionType.CREATE_INVOICE_ACTION),
      color: colors.sereneBlue,
      eventType: TrackEventType.UPLOAD_INVOICE,
      disabled: isMember,
    },
    dispatch: {
      title: isWeb() ? 'Upload Dispatch Note' : 'Upload Dispatch',
      icon: 'Dispatch',
      onPress: () => actionPress(ChatActionType.CREATE_DISPATCH_NOTES),
      color: colors.veryPaleOrange,
      disabled: isMember,
    },
    sendDispatch: {
      title: 'Send Dispatch Note',
      icon: 'DispatchNote',
      onPress: () => actionPress(ChatActionType.SEND_DISPATCH_NOTES),
      color: colors.lavender,
      disabled: isMember,
      hideInMobile: true,
      hideInWeb: false,
    },
    priceList: {
      title: 'Send Price List',
      icon: 'Prices',
      onPress: () => actionPress(ChatActionType.SEND_PRICE_LIST),
      color: colors.lavender,
      disabled: isMember,
      hideInMobile: true,
      hideInWeb: false,
    },
    invoice: {
      title: 'Send Invoices',
      icon: 'Invoice',
      onPress: () => actionPress(ChatActionType.SEND_INVOICES),
      color: colors.pinkLace,
      disabled: isMember,
    },
    sendOrderReceipt: {
      title: 'Send Order Receipt',
      icon: 'OrderReceipt',
      onPress: () => actionPress(ChatActionType.SEND_ORDER_RECEIPT),
      color: colors.lavender,
      disabled: isMember,
      hideInMobile: true,
      hideInWeb: false,
    },
    template: {
      title: 'Send Template',
      icon: 'Template',
      onPress: () => actionPress(ChatActionType.SEND_TEMPLATE),
      color: colors.paleSpringBud,
      disabled: isMember,
      hideInMobile: true,
    },
    ledger: {
      title: 'Send Ledger',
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
    },
    paymentRequest: {
      title: 'Send Payment Request',
      icon: 'Payment',
      onPress: () => actionPress(ChatActionType.SEND_PAYMENT_REQUEST),
      color: colors.lemonChiffon,
      disabled: isMember,
      eventType: TrackEventType.SEND_PAYMENT_REQUEST,
    },
    sendPaymentReceipt: {
      title: 'Send Payment Receipt',
      icon: 'PaymentReceipt',
      onPress: () => actionPress(ChatActionType.SEND_PAYMENT_RECEIPT),
      color: colors.lavender,
      disabled: isMember,
      hideInMobile: true,
      hideInWeb: false,
    },
    campaign: {
      title: 'Send Campaign',
      icon: 'Campaign',
      onPress: () => actionPress(ChatActionType.SEND_CAMPAIGNS),
      color: colors.azureishWhite,
      disabled: isMember,
      eventType: TrackEventType.CLICKS_CAMPAIGN,
    },
    uploadPayment: {
      title: 'Upload Payment',
      icon: 'Payment',
      onPress: () => actionPress(ChatActionType.UPLOAD_PAYMENT),
      color: colors.lemonChiffon,
      disabled: isMember,
      eventType: TrackEventType.UPLOAD_PAYMENT,
      hideInMobile: true,
    },
    collectPayment: {
      title: 'Collect Payment',
      icon: 'CollectPayment',
      onPress: () => actionPress(ChatActionType.COLLECT_PAYMENT),
      color: colors.sereneBlue,
      disabled: isMember,
      eventType: TrackEventType.UPLOAD_PAYMENT,
      hideInMobile: loggedInUser !== 'sales',
      hideInWeb: true,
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
  } else if (isChannel) {
    const reqActions = Object.entries(CHAT_ACTION_BUTTONS)
      .filter(([k]) =>
        [
          'scheme',
          'template',
          'campaign',
          'priceList',
          'sendDispatch',
          'sendOrderReceipt',
          'sendPaymentReceipt',
        ].includes(k)
      )
      .map(([k, v]) => ({ ...v, id: k as ChatActions }));
    return isWeb() ? [...reqActions] : [...MEDIA_ACTIONS, ...reqActions];
  } else if (isIssue) {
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
    return isWeb()
      ? [...reqIssueAction, ...MEDIA_ACTIONS]
      : [...MEDIA_ACTIONS, ...reqIssueAction];
  } else {
    return isWeb()
      ? [...OTHER_ACTIONS, ...MEDIA_ACTIONS]
      : [...MEDIA_ACTIONS, ...OTHER_ACTIONS];
  }
};
