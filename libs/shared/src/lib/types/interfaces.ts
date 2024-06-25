import { InputKeyboardType } from './enum';
import { ValidationRule } from '../helpers/function-types';
import { StyleProp, TextStyle } from 'react-native';

export interface ValidationResult {
  error?: string;
  success: boolean;
}

export interface InputValueResult {
  isValid: boolean;
  result: ValidationResult[];
  value: string;
}

export interface SharedContext {
  route: string;
  orderId: number;
}

export interface PaymentErrorBottomSheetModalRef {
  showBottomSheetModal: () => void;
}

export interface FormValue {
  value?: any;
  key: string;
  isValid?: boolean;
}

export interface Inputs {
  title?: string;
  validationRules?: ValidationRule[];
  initialValue?: string;
  mask?: string;
  maskType?: string;
  label: string;
  mode?: string;
  key?: string;
  placeholder?: string;
  errorStrings?: string[];
  inputKeyBoardType?: InputKeyboardType;
  prefixText?: string;
  outlineColor?: string;
  maxLength?: number;
  disabled?: boolean;
  autoCapitalized?: boolean;
  pasteDisabled?: boolean;
  backgroundColor?: string;
  cursorHidden?: boolean;
}

export interface ShimmerTextRefObject {
  show: () => void;
  hide: () => void;
}

export interface ShimmerRefObject {
  show: () => void;
  hide: () => void;
}
export interface CalendarCarouselObject {
  date: string;
  day: string;
}

export interface CollectionListItem {
  amount: string;
  name: string;
  lastPaidDate: string;
  dueDate: string;
}

export interface RoutesListItem {
  address: string;
  id: string;
}
export interface UnpaidItemInvoice {
  id: string;
  amount: number;
  invoiceNumber: string;
  date: string;
  days: string;
}

export interface DropDownOptions {
  mainText: any;
  subText?: string;
  icon?: React.ReactNode;
  id: string;
  slug?: any;
  textStyle?: StyleProp<TextStyle>;
}

export interface FileUploadOutput {
  uri: string | null | ArrayBuffer;
  name: string;
  file: File;
  lastModified: number;
  size: number;
  data: any;
  type?: string;
}

export enum DocumentMimeTypes {
  PDF = 'application/pdf',
  JPEG = 'image/jpeg',
  PNG = 'image/png',
  XLS = 'application/vnd.ms-excel',
  XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  CSV = 'text/csv',
  TXT = 'text/plain',
}

export interface ChannelMetadata {
  id: string;
  description?: string;
  latestMessage?: string;
  latestMessageTimeToken?: string;
  latestTransactionMessage?: string;
  channelName: string;
  type: string;
  isActive: boolean;
  hasLatestOrder: boolean;
  hasLatestPayment: boolean;
  action?: string;
  hasPriceListEnquiry: boolean;
  latestWaMessageTimeToken?: string;
}

export interface UnreadMessageCount {
  type: string;
  count: number;
}

export interface ChatActionNoteOption {
  id: string;
  label: string;
}


