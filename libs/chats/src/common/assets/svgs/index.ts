import { isWeb } from '@zonofi/common';

import BackIcon from './back_icon.svg';
import { ReactComponent as InfoIconWeb } from './info.svg';
import InfoIconNative from './info.svg';
import WhatsappIcon from './whatsapp-icon.svg';
import ZoeyIcon from './zoey-icon.svg';
import ChatBackground from './chat-background.svg';
import { ReactComponent as ArrowDownWeb } from './arrow-down.svg';
import ArrowDownNative from './arrow-down.svg';
import { ReactComponent as ForwardArrowWeb } from './forward.svg';
import ForwardArrowNative from './forward.svg';
import { ReactComponent as EyeWeb } from './eye.svg';
import EyeNative from './eye.svg';
import { ReactComponent as CopyWeb } from './copy.svg';
import CopyNative from './copy.svg';
import { ReactComponent as EditWeb } from './edit.svg';
import EditNative from './edit.svg';
import { ReactComponent as ReplyWeb } from './reply.svg';
import ReplyNative from './reply.svg';
import { ReactComponent as DeleteWeb } from './delete.svg';
import DeleteNative from './delete.svg';
import { ReactComponent as SpinnerWeb } from './spinner.svg';
import SpinnerNative from './spinner.svg';
import { ReactComponent as IssueWeb } from './issue.svg';
import IssueNative from './issue.svg';
import Emoji from './emoji.svg';
import { ReactComponent as AirplaneWeb } from './airplane.svg';
import AirplaneNative from './airplane.svg';
import { ReactComponent as CloseWeb } from './close.svg';
import CloseNative from './close.svg';

export const ChatSVGS = {
  BackIcon,
  InfoIcon: isWeb() ? InfoIconWeb : InfoIconNative,
  WhatsappIcon,
  ZoeyIcon,
  ChatBackground,
  ArrowDown: isWeb() ? ArrowDownWeb : ArrowDownNative,
  Forward: isWeb() ? ForwardArrowWeb : ForwardArrowNative,
  Eye: isWeb() ? EyeWeb : EyeNative,
  Copy: isWeb() ? CopyWeb : CopyNative,
  Edit: isWeb() ? EditWeb : EditNative,
  Reply: isWeb() ? ReplyWeb : ReplyNative,
  Delete: isWeb() ? DeleteWeb : DeleteNative,
  Spinner: isWeb() ? SpinnerWeb : SpinnerNative,
  Issue: isWeb() ? IssueWeb : IssueNative,
  Emoji,
  Airplane: isWeb() ? AirplaneWeb : AirplaneNative,
  Close: isWeb() ? CloseWeb : CloseNative,
};
