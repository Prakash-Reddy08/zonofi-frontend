import { ChatActionType, isWeb } from '@zonofi/common';
import {
  ChatActionItems,
  ChatActions,
  useGetChatActions,
} from './chat-action-menu';
import { i18nService } from '@zonofi/i18n';
import { dispatch, updateChatActionDrawer } from '@zonofi/seller-rtk-store';

interface TagsActionsProps {
  title?: string;
  chatActionId: ChatActions;
  icon?: string;
  onPress?: () => void;
  getTitle?: boolean;
}

const OrderTagActions: TagsActionsProps[] = [
  { icon: 'Edit', chatActionId: 'createOrder' },
  {
    title: 'CREATE_DISPATCH',
    icon: 'FileUploadComponent',
    chatActionId: 'dispatch',
    getTitle: true,
  },
  {
    title: 'SEND_ORDERS',
    icon: 'SendComponent',
    chatActionId: 'sendOrderReceipt',
    getTitle: true,
  },
  {
    title: 'CREATE_CUSTOMER',
    icon: 'SendComponent',
    chatActionId: 'createCustomer',
    onPress: () => {
      dispatch(
        updateChatActionDrawer({
          open: true,
          type: ChatActionType.CREATE_CUSTOMER,
        })
      );
    },
    getTitle: true,
  },
  { chatActionId: 'campaign' },
  { chatActionId: 'template' },
  { chatActionId: 'invoice' },
  { chatActionId: 'uploadInvoice' },
  { chatActionId: 'sendDispatch' },
  { chatActionId: 'sendPaymentReceipt' },
];

const PaymentTagActions: TagsActionsProps[] = [
  {
    title: 'UPLOAD_PAYMENT',
    icon: 'FileUploadComponent',
    chatActionId: 'uploadPayment',
    getTitle: true,
  },
  {
    icon: 'SendComponent',
    chatActionId: 'paymentRequest',
  },
  { chatActionId: 'invoice' },
  { chatActionId: 'uploadInvoice' },
  { chatActionId: 'ledger' },
  { chatActionId: 'dispatch' },
  { chatActionId: 'sendDispatch' },
  { chatActionId: 'sendPaymentReceipt' },
];

export const useGetTagActions = ({
  channelId,
  tagType,
  actionEvents,
}: {
  channelId: string;
  tagType: 'order' | 'payment' | '';
  actionEvents?: Partial<Record<ChatActions, () => void>>;
}): { quick: ChatActionItems[]; more: ChatActionItems[] } => {
  const chatActions = useGetChatActions({
    channelId,
    actionEvents: actionEvents || {},
    treatAsCustomer: true,
  });
  const chatActionsMap = Object.fromEntries(
    chatActions.map((action) => [action.id, action])
  );
  const actions =
    tagType === 'order'
      ? OrderTagActions
      : tagType === 'payment'
        ? PaymentTagActions
        : [];

  const allActions = actions
    .map((item) => {
      const merged = {
        ...chatActionsMap[item.chatActionId],
        ...item,
      };

      if (item.getTitle) {
        merged.title = i18nService.t(`chats:${merged.title}`);
      }

      return merged;
    })
    .filter(({ hideInWeb = false, hideInMobile = false }) =>
      isWeb() ? !hideInWeb : !hideInMobile
    );
  const quick = allActions.length > 0 ? allActions.slice(0, 2) : [];
  const more = allActions.length > 2 ? allActions.slice(2) : [];

  return { quick, more };
};
