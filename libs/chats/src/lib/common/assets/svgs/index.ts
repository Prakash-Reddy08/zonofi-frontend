import { isWeb } from '@zonofi/common';

import WhatsappIcon from './whatsapp-icon.svg';
import ZoeyIcon from './zoey-icon.svg';
import BackIcon from './back_icon.svg';
import { ReactComponent as InfoIconWeb } from './info.svg';
import InfoIconNative from './info.svg';
import { ReactComponent as EyeWeb } from './eye.svg';
import EyeNative from './eye.svg';
import { ReactComponent as CloseWeb } from './close.svg';
import CloseNative from './close.svg';
import { ReactComponent as AddButtonWeb } from './add-button.svg';
import AddButtonNative from './add-button.svg';
import Photos from './photo.svg';
import Camera from './camera.svg';
import Attachment from './attachment.svg';
import { ReactComponent as UploadArrowWeb } from './upload-arrow.svg';
import UploadArrowNative from './upload-arrow.svg';
import { ReactComponent as CreateOrder } from './create-order.svg';
import { ReactComponent as PricesWeb } from './prices-web.svg';
import PricesNative from './prices-native.svg';
import { ReactComponent as SchemeWeb } from './scheme-web.svg';
import SchemeNative from './scheme-native.svg';
import { ReactComponent as InvoiceWeb } from './invoice-web.svg';
import InvoiceNative from './invoice-native.svg';
import { ReactComponent as TemplateWeb } from './template-web.svg';
import TemplateNative from './template-web.svg';
import { ReactComponent as PaymentWeb } from './payment-web.svg';
import PaymentNative from './payment-native.svg';
import { ReactComponent as LedgerWeb } from './ledger-web.svg';
import LedgerNative from './ledger-native.svg';
import Emoji from './emoji.svg';
import { ReactComponent as AirplaneWeb } from './airplane.svg';
import AirplaneNative from './airplane.svg';
import ChatBackground from './chat-background.svg';
import { ReactComponent as ArrowDownWeb } from './arrow-down.svg';
import ArrowDownNative from './arrow-down.svg';
import { ReactComponent as ForwardArrowWeb } from './forward.svg';
import ForwardArrowNative from './forward.svg';
import PdfIcon from './pdf.svg';

export const ChatSVGS = {
  WhatsappIcon,
  ZoeyIcon,
  BackIcon,
  InfoIcon: isWeb() ? InfoIconWeb : InfoIconNative,
  Eye: isWeb() ? EyeWeb : EyeNative,
  Close: isWeb() ? CloseWeb : CloseNative,
  AddButton: isWeb() ? AddButtonWeb : AddButtonNative,
  Photos,
  Camera,
  Attachment,
  UploadArrow: isWeb() ? UploadArrowWeb : UploadArrowNative,
  CreateOrder: isWeb() ? CreateOrder : AddButtonNative,
  Prices: isWeb() ? PricesWeb : PricesNative,
  Scheme: isWeb() ? SchemeWeb : SchemeNative,
  Invoice: isWeb() ? InvoiceWeb : InvoiceNative,
  Template: isWeb() ? TemplateWeb : TemplateNative,
  Ledger: isWeb() ? LedgerWeb : LedgerNative,
  Payment: isWeb() ? PaymentWeb : PaymentNative,
  Emoji,
  Airplane: isWeb() ? AirplaneWeb : AirplaneNative,
  ChatBackground,
  ArrowDown: isWeb() ? ArrowDownWeb : ArrowDownNative,
  ForwardArrow: isWeb() ? ForwardArrowWeb : ForwardArrowNative,
  PdfIcon,
};
