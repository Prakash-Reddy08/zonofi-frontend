import { isWeb } from '@zonofi/common';

import BackIcon from './back_icon.svg';
import InfoIconWeb from './info.svg?component';
import InfoIconNative from './info.svg';
import WhatsappIcon from './whatsapp-icon.svg';
import ZoeyIcon from './zoey-icon.svg';
import ArrowDownWeb from './arrow-down.svg?component';
import ArrowDownNative from './arrow-down.svg';
import ForwardArrowWeb from './forward.svg?component';
import ForwardArrowNative from './forward.svg';
import EyeWeb from './eye.svg?component';
import EyeNative from './eye.svg';
import CopyWeb from './copy.svg?component';
import CopyNative from './copy.svg';
import EditWeb from './edit.svg?component';
import EditNative from './edit.svg';
import ReplyWeb from './reply.svg?component';
import ReplyNative from './reply.svg';
import DeleteWeb from './delete.svg?component';
import DeleteNative from './delete.svg';
import SpinnerWeb from './spinner.svg?component';
import SpinnerNative from './spinner.svg';
import IssueWeb from './issue.svg?component';
import IssueNative from './issue.svg';
import Emoji from './emoji.svg';
import AirplaneWeb from './airplane.svg?component';
import AirplaneNative from './airplane.svg';
import CloseWeb from './close.svg?component';
import CloseNative from './close.svg';
import AddButtonWeb from './add-button.svg?component';
import AddButtonNative from './add-button.svg';
import UploadArrowWeb from './upload-arrow.svg?component';
import UploadArrowNative from './upload-arrow.svg';
import Photos from './photo.svg';
import Camera from './camera.svg';
import Files from './files.svg';
import CreateOrderWeb from './create-order-web.svg?component';
import CreateOrderNative from './create-order-native.svg';
import PricesWeb from './prices-web.svg?component';
import PricesNative from './prices-native.svg';
import SchemeWeb from './scheme-web.svg?component';
import SchemeNative from './scheme-native.svg';
import InvoiceWeb from './invoice-web.svg?component';
import DispatchNoteWeb from './Dispatch Note.svg?component';
import OrderReceiptWeb from './Order Receipt.svg?component';
import PaymentReceiptWeb from './Payment Receipt.svg?component';

import InvoiceNative from './invoice-native.svg';
import TemplateWeb from './template-web.svg?component';
import TemplateNative from './template-web.svg';
import PaymentWeb from './payment-web.svg?component';
import PaymentNative from './payment-native.svg';
import LedgerWeb from './ledger-web.svg?component';
import LedgerNative from './ledger-native.svg';
import CampaignWeb from './campaign-web.svg?component';
import CampaignNative from './campaign-native.svg';
import UploadInvoiceNative from './upload-invoice-native.svg';
import CloseCircleWeb from './x-circle.svg?component';
import CloseCircleNative from './x-circle.svg';
import Lock from './lock.svg';
import CsvFile from './csv_file.svg';
import PdfFile from './pdf_file.svg';
import XlsFile from './xls_file.svg';
import TextFile from './text_file.svg';
import UnknownFile from './unknown_file.svg';
import DispatchIconNative from './dispatch-native.svg';
import DispatchIconWeb from './dispatch-web.svg?component';
import Redirect from './redirect.svg';
import RedirectWeb from './redirect.svg?component';
import BrownSpinner from './brown_spinner.svg';
import VerifiedAccount from './verified_account.svg';
import CheckMark from './check_mark.svg';
import MarketInfoIcon from './market.svg';
import CheckIn from './check-in.svg';
import GreenTickCheckIn from './green-tick-check-in.svg';
import CollectPaymentNative from './collect-payment.svg';
import CartIcon from './cart.svg?component';

import ChatAvatarOrder from './chat-avatar-order.svg';
import ChatAvatarDispatch from './chat-avatar-dispatch.svg';
import ChatAvatarGeneral from './chat-avatar-general.svg';
import ChatAvatarInvoice from './chat-avatar-invoice.svg';
import ChatAvatarPayment from './chat-avatar-payment.svg';

import MsgFailed from './msg-failed.svg';
import UnsubscribeWeb from './unsubscribe-msg.svg?component';
import UnsubscribeRedWeb from './unsubscribe-msg-red.svg?component';
import UnsubscribeNative from './unsubscribe-msg.svg';

import InfoGreyWeb from './info-grey.svg?component';
import InfoGrey from './info-grey.svg';
import WarningRed from './warning.svg';
import Share from './share.svg';
import CopyGrey from './copy-grey.svg';
import CopyGreyComponent from './copy-grey.svg?component';
import TickCircleGreen from './tick-circle.svg';

import ImpressionNative from './impression.svg';
import ImpressionWeb from './impression.svg?component';
import EngagedNative from './engaged.svg';
import EngagedWeb from './engaged.svg?component';
import OrderedNative from './ordered.svg';
import OrderedWeb from './ordered.svg?component';
import ExpandEmojies from './ExpandEmojies.svg';
import ExpandEmojiesSelected from './ExpandEmojiesSelected.svg';
import HamburgerMenu from './HamburgerMenu.svg';
import TagBlackOutline from './tag-black-outline.svg?component';
import Tag from './tag-black-outline.svg';
import Send from './send-outline.svg';
import FileUpload from './file-upload.svg';
import SendOrderReceipt from './send-order-receipt.svg';
import SendPaymentReceipt from './send-payment-receipt.svg';
import DispatchNotNative from './dispatch-note-native.svg';

export const ChatSVGS = {
  MarketInfoIcon,
  BackIcon,
  Dispatch: isWeb() ? DispatchIconWeb : DispatchIconNative,
  InfoIcon: isWeb() ? InfoIconWeb : InfoIconNative,
  WhatsappIcon,
  ZoeyIcon,
  ArrowDown: isWeb() ? ArrowDownWeb : ArrowDownNative,
  Forward: isWeb() ? ForwardArrowWeb : ForwardArrowNative,
  Eye: isWeb() ? EyeWeb : EyeNative,
  Copy: isWeb() ? CopyWeb : CopyNative,
  Edit: isWeb() ? EditWeb : EditNative,
  EditOutline: EditNative,
  Reply: isWeb() ? ReplyWeb : ReplyNative,
  Delete: isWeb() ? DeleteWeb : DeleteNative,
  Spinner: isWeb() ? SpinnerWeb : SpinnerNative,
  Issue: isWeb() ? IssueWeb : IssueNative,
  Emoji,
  Airplane: isWeb() ? AirplaneWeb : AirplaneNative,
  Close: isWeb() ? CloseWeb : CloseNative,
  AddButton: isWeb() ? AddButtonWeb : AddButtonNative,
  UploadArrow: isWeb() ? UploadArrowWeb : UploadArrowNative,
  Photos,
  Camera,
  Files,
  ExpandEmojiesSelected: ExpandEmojiesSelected,
  CreateOrder: isWeb() ? CreateOrderWeb : CreateOrderNative,
  Prices: isWeb() ? PricesWeb : PricesNative,
  Scheme: isWeb() ? SchemeWeb : SchemeNative,
  Invoice: isWeb() ? InvoiceWeb : InvoiceNative,
  DispatchNote: isWeb() ? DispatchNoteWeb : DispatchNotNative,
  OrderReceipt: isWeb() ? OrderReceiptWeb : SendOrderReceipt,
  PaymentReceipt: isWeb() ? PaymentReceiptWeb : SendPaymentReceipt,
  Template: isWeb() ? TemplateWeb : TemplateNative,
  Ledger: isWeb() ? LedgerWeb : LedgerNative,
  Payment: isWeb() ? PaymentWeb : PaymentNative,
  Campaign: isWeb() ? CampaignWeb : CampaignNative,
  UploadInvoice: isWeb() ? InvoiceWeb : UploadInvoiceNative,
  CloseCircle: isWeb() ? CloseCircleWeb : CloseCircleNative,
  CollectPayment: isWeb() ? PaymentWeb : CollectPaymentNative,
  Lock,
  CartIcon,
  CsvFile,
  PdfFile,
  XlsFile,
  TextFile,
  UnknownFile,
  BrownSpinner,
  VerifiedAccount,
  CheckMark,
  CheckIn,
  GreenTickCheckIn,
  Redirect: isWeb() ? RedirectWeb : Redirect,
  ChatAvatarOrder,
  ChatAvatarDispatch,
  ChatAvatarGeneral,
  ChatAvatarInvoice,
  ChatAvatarPayment,
  MsgFailed,
  Unsubscribe: isWeb() ? UnsubscribeRedWeb : UnsubscribeNative,
  UnsubscribeBlack: UnsubscribeWeb,
  MessageInfo: isWeb() ? InfoGreyWeb : InfoGrey,
  WarningRed,
  Share,
  CopyGrey: isWeb() ? CopyGreyComponent : CopyGrey,
  TickCircleGreen,
  Impression: isWeb() ? ImpressionWeb : ImpressionNative,
  Engaged: isWeb() ? EngagedWeb : EngagedNative,
  Ordered: isWeb() ? OrderedWeb : OrderedNative,
  ExpandEmojies: ExpandEmojies,
  HamburgerMenu: HamburgerMenu,
  Tag: isWeb() ? TagBlackOutline : Tag,
  Send,
  FileUpload,
};
