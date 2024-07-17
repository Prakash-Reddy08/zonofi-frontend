import { isWeb } from '@zonofi/common';

import BackIcon from './back_icon.svg';
import { ReactComponent as InfoIconWeb } from './info.svg';
import InfoIconNative from './info.svg';
import WhatsappIcon from './whatsapp-icon.svg';
import ZoeyIcon from './zoey-icon.svg';

export const ChatSVGS = {
  BackIcon,
  InfoIcon: isWeb() ? InfoIconWeb : InfoIconNative,
  WhatsappIcon,
  ZoeyIcon,
};
