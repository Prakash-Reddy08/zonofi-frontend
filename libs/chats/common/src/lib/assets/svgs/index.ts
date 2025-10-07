import { isWeb } from '@zonofi/common';

import BackIcon from './back_icon.svg';
import { ReactComponent as InfoIconWeb } from './info.svg';
import InfoIconNative from './info.svg';
import WhatsappIcon from './whatsapp-icon.svg';
import ZoeyIcon from './zoey-icon.svg';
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
import { ReactComponent as AddButtonWeb } from './add-button.svg';
import AddButtonNative from './add-button.svg';
import { ReactComponent as UploadArrowWeb } from './upload-arrow.svg';
import UploadArrowNative from './upload-arrow.svg';
import Photos from './photo.svg';
import Camera from './camera.svg';
import Files from './files.svg';
import { ReactComponent as CreateOrderWeb } from './create-order-web.svg';
import CreateOrderNative from './create-order-native.svg';
import { ReactComponent as PricesWeb } from './prices-web.svg';
import PricesNative from './prices-native.svg';
import { ReactComponent as SchemeWeb } from './scheme-web.svg';
import SchemeNative from './scheme-native.svg';
import { ReactComponent as InvoiceWeb } from './invoice-web.svg';
import { ReactComponent as DispatchNoteWeb } from './Dispatch Note.svg';
import { ReactComponent as OrderReceiptWeb } from './Order Receipt.svg';
import { ReactComponent as PaymentReceiptWeb } from './Payment Receipt.svg';

import InvoiceNative from './invoice-native.svg';
import { ReactComponent as TemplateWeb } from './template-web.svg';
import TemplateNative from './template-web.svg';
import { ReactComponent as PaymentWeb } from './payment-web.svg';
import PaymentNative from './payment-native.svg';
import { ReactComponent as LedgerWeb } from './ledger-web.svg';
import LedgerNative from './ledger-native.svg';
import { ReactComponent as CampaignWeb } from './campaign-web.svg';
import CampaignNative from './campaign-native.svg';
import UploadInvoiceNative from './upload-invoice-native.svg';
import { ReactComponent as CloseCircleWeb } from './x-circle.svg';
import CloseCircleNative from './x-circle.svg';
import Lock from './lock.svg';
import CsvFile from './csv_file.svg';
import PdfFile from './pdf_file.svg';
import XlsFile from './xls_file.svg';
import TextFile from './text_file.svg';
import UnknownFile from './unknown_file.svg';
import DispatchIconNative from './dispatch-native.svg';
import { ReactComponent as DispatchIconWeb } from './dispatch-web.svg';
import Redirect from './redirect.svg';
import { ReactComponent as RedirectWeb } from './redirect.svg';
import BrownSpinner from './brown_spinner.svg';
import VerifiedAccount from './verified_account.svg';
import CheckMark from './check_mark.svg';
import MarketInfoIcon from './market.svg';
import CheckIn from './check-in.svg';
import GreenTickCheckIn from './green-tick-check-in.svg';
import CollectPaymentNative from './collect-payment.svg';
import { ReactComponent as CartIcon } from './cart.svg';

import ChatAvatarOrder from './chat-avatar-order.svg';
import ChatAvatarDispatch from './chat-avatar-dispatch.svg';
import ChatAvatarGeneral from './chat-avatar-general.svg';
import ChatAvatarInvoice from './chat-avatar-invoice.svg';
import ChatAvatarPayment from './chat-avatar-payment.svg';

import MsgFailed from './msg-failed.svg';
import { ReactComponent as UnsubscribeWeb } from './unsubscribe-msg.svg';
import { ReactComponent as UnsubscribeRedWeb } from './unsubscribe-msg-red.svg';
import UnsubscribeNative from './unsubscribe-msg.svg';

import { ReactComponent as InfoGreyWeb } from './info-grey.svg';
import InfoGrey from './info-grey.svg';
import WarningRed from './warning.svg';
import Share from './share.svg';
import CopyGrey from './copy-grey.svg';
import { ReactComponent as CopyGreyComponent } from './copy-grey.svg';
import TickCircleGreen from './tick-circle.svg';

import ImpressionNative from './impression.svg';
import { ReactComponent as ImpressionWeb } from './impression.svg';
import EngagedNative from './engaged.svg';
import { ReactComponent as EngagedWeb } from './engaged.svg';
import OrderedNative from './ordered.svg';
import { ReactComponent as OrderedWeb } from './ordered.svg';
import ExpandEmojies from './ExpandEmojies.svg';
import ExpandEmojiesSelected from './ExpandEmojiesSelected.svg';
import HamburgerMenu from './HamburgerMenu.svg';
import { ReactComponent as TagBlackOutline } from './tag-black-outline.svg';
import Tag from './tag-black-outline.svg';
import Send from './send-outline.svg';
import FileUpload from './file-upload.svg';
import SendOrderReceipt from './send-order-receipt.svg';
import SendPaymentReceipt from './send-payment-receipt.svg';
import DispatchNotNative from './dispatch-note-native.svg';
import UserSmall from './user-small.svg';
import NotePad from './note-pad.svg';
import BlueCheck from './blue-check.svg';

export const ChatSVGS = {
  MarketInfoIcon,
  BackIcon,
  Dispatch: isWeb() ? DispatchIconWeb : DispatchIconNative,
  InfoIcon: isWeb() ? InfoIconWeb : InfoIconNative,
  WhatsappIcon,
  ZoeyIcon,
  UserSmall,
  BlueCheck,
  NotePad,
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
