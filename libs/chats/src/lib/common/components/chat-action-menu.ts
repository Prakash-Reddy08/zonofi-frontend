import { colors, isWeb } from '@zonofi/common';
import {
  getCurrentChannel,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';

type ChatActions =
  | 'image'
  | 'camera'
  | 'file'
  | 'media'
  | 'order'
  | 'price'
  | 'scheme'
  | 'invoice'
  | 'paymentRequest'
  | 'template'
  | 'ledger'
  | 'uploadInvoice';

interface ChatActionOptions {
  title: string;
  icon: string;
  onPress: () => void;
  color: string;
  disabled?: boolean;
}

const CHAT_ACTION_BUTTONS: Record<ChatActions, ChatActionOptions> = {
  media: {
    title: 'Upload Media',
    icon: 'UploadArrow',
    onPress: () => {},
    color: colors.gainsboro,
  },
  image: {
    title: 'Photos',
    icon: 'Photos',
    onPress: () => {},
    color: colors.gainsboro,
  },
  camera: {
    title: 'Camera',
    icon: 'Camera',
    onPress: () => {},
    color: colors.gainsboro,
  },
  file: {
    title: 'Files',
    icon: 'Attachment',
    onPress: () => {},
    color: colors.gainsboro,
  },
  order: {
    title: 'Create Order',
    icon: 'CreateOrder',
    onPress: () => {},
    color: colors.gainsboro,
  },
  price: {
    title: 'Send Prices',
    icon: 'Prices',
    onPress: () => {},
    color: colors.lavender,
  },
  scheme: {
    title: 'Send Schemes',
    icon: 'Scheme',
    onPress: () => {},
    color: colors.paleLavender,
    disabled: true,
  },
  invoice: {
    title: 'Send Invoices',
    icon: 'Invoice',
    onPress: () => {},
    color: colors.pinkLace,
  },
  template: {
    title: 'Send Template',
    icon: 'Template',
    onPress: () => {},
    color: colors.gainsboro,
  },
  ledger: {
    title: 'Send Ledger',
    icon: 'Ledger',
    onPress: () => {},
    color: colors.mistyRose,
  },
  paymentRequest: {
    title: 'Send Payment Request',
    icon: 'Payment',
    onPress: () => {},
    color: colors.lemonChiffon,
  },
  uploadInvoice: {
    title: 'Upload Invoice',
    icon: 'UploadArrow',
    onPress: () => {},
    color: colors.gainsboro,
  },
};

export const useGetChatActions = (
  inputDisabled: boolean = false
): ChatActionOptions[] => {
  const loggedInUser = useGetLoggedInUserType();

  const currentChannel = useAppSelector(getCurrentChannel);
  const { type } = currentChannel || {};
  // const isChannel = !type.includes('TH');
  const isChannel = false;

  const MEDIA_ACTIONS = Object.entries(CHAT_ACTION_BUTTONS)
    .filter(([k]) =>
      (isWeb() ? ['media'] : ['image', 'camera', 'file']).includes(k)
    )
    .map(([, v]) => v);

  const OTHER_ACTIONS = Object.entries(CHAT_ACTION_BUTTONS)
    .filter(([k]) => !['image', 'camera', 'file', 'media'].includes(k))
    .map(([, v]) => v);

  if (inputDisabled) {
    return [CHAT_ACTION_BUTTONS['template']];
  } else if (loggedInUser === 'distributor') {
    return Object.values(MEDIA_ACTIONS);
  } else if (isChannel) {
    const reqActions = Object.entries(CHAT_ACTION_BUTTONS)
      .filter(([k]) => ['price', 'scheme', 'template'].includes(k))
      .map(([, v]) => v);
    return isWeb()
      ? [...reqActions, ...MEDIA_ACTIONS]
      : [...MEDIA_ACTIONS, ...reqActions];
  } else {
    return isWeb()
      ? [...OTHER_ACTIONS, ...MEDIA_ACTIONS]
      : [...MEDIA_ACTIONS, ...OTHER_ACTIONS];
  }
};
