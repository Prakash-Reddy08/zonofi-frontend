import { isWeb } from '@zonofi/common';

import WhatsappIcon from './whatsapp-icon.svg';
import ZoeyIcon from './zoey-icon.svg';
import BackIcon from './back_icon.svg';
import { ReactComponent as InfoIconWeb } from './info.svg';
import InfoIconNative from './info.svg';

export const ChatSVGS = {
  WhatsappIcon,
  ZoeyIcon,
  BackIcon,
  InfoIcon: isWeb() ? InfoIconWeb : InfoIconNative,
};
