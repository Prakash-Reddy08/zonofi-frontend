import { isWeb } from '@zonofi/common';

import BackIcon from './back_icon.svg';
import { ReactComponent as InfoIconWeb } from './info.svg';
import InfoIconNative from './info.svg';
import WhatsappIcon from './whatsapp-icon.svg';
import ZoeyIcon from './zoey-icon.svg';
import ChatBackground from './chat-background.svg';
import { ReactComponent as ArrowDownWeb } from './arrow-down.svg';
import ArrowDownNative from './arrow-down.svg';
import ForwardArrow from './forward.svg';
import { ReactComponent as EyeWeb } from './eye.svg';
import EyeNative from './eye.svg';
import PdfIcon from './pdf.svg';

export const ChatSVGS = {
  BackIcon,
  InfoIcon: isWeb() ? InfoIconWeb : InfoIconNative,
  WhatsappIcon,
  ZoeyIcon,
  ChatBackground,
  ArrowDown: isWeb() ? ArrowDownWeb : ArrowDownNative,
  ForwardArrow,
  Eye: isWeb() ? EyeWeb : EyeNative,
  PdfIcon,
};
