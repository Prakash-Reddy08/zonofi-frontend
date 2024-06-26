import { isWeb } from '@zonofi/common';

import WhatsappIcon from './whatsapp-icon.svg';
import ZoeyIcon from './zoey-icon.svg';
import BackIcon from './back_icon.svg';
import { ReactComponent as InfoIconWeb } from './info.svg';
import InfoIconNative from './info.svg';
import { ReactComponent as EyeWeb } from './eye.svg';
import EyeNative from './eye.svg';
import { ReactComponent as CloseWeb } from './close.svg';
import CloseNative from './eye.svg';

export const ChatSVGS = {
  WhatsappIcon,
  ZoeyIcon,
  BackIcon,
  InfoIcon: isWeb() ? InfoIconWeb : InfoIconNative,
  Eye: isWeb() ? EyeWeb : EyeNative,
  Close: isWeb() ? CloseWeb : CloseNative,
};
