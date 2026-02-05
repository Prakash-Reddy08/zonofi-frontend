import { ConversationData } from '@zonofi/zono-money-store';

export interface PriceUpdatedProduct {
  productId: number;
  pvId: number;
  price: number;
  ptr?: number;
}

export type ProductPriceUpdateMap = Record<string, PriceUpdatedProduct>;

export interface ValidationResult {
  error?: string;
  success: boolean;
}

export type ValidationRule = (
  value: string,
  error?: string
) => ValidationResult;

export enum DateRangeKeys {
  Today = 'Today',
  Yesterday = 'Yesterday',
  ThisWeek = 'This Week',
  LastWeek = 'Last Week',
  ThisMonth = 'This Month',
  Last3Months = 'Last 3 Months',
}

export interface ChipDataItem {
  id: string;
  value: string;
  selected: boolean;
}

export interface ChipFilterSection {
  items: ChipDataItem[];
  onItemPress: (item: ChipDataItem) => void;
}

export interface ModalContentItemData {
  icon: JSX.Element;
  title: string;
  description?: string;
  onPress: () => void;
  isSelected?: boolean;
}

export type ConvervationModalVariant =
  | 'none'
  | 'assign'
  | 'update-status'
  | 'tags'
  | 'more';

export interface ConversationModalState {
  variant: ConvervationModalVariant;
  open: boolean;
  conversation: ConversationData;
}

export interface DisplayNotificationObject
  extends ConversationAssignmentNotificationData {
  title: string;
  body: string;
  type: 'conversation_assignment';
}

export interface ConversationAssignmentNotificationData {
  type: string;
  customerId: string;
  notificationType: string;
  conversationId: string;
  customerName: string;
}

export interface FilterProps {
  chipFilters?: React.ReactNode;
  selectCheckbox?: React.ReactNode;
}

export interface PaginationMeta {
  startRecord: number;
  endRecord: number;
  totalCount: number;
}

export enum TripInfoTaskType {
  NOT_CLOCKED_IN = 'NOT_CLOCKED_IN',
  ALREADY_CHECKED_IN = 'ALREADY_CHECKED_IN',
  NOT_CHECKED_OUT = 'NOT_CHECKED_OUT',
  NOT_CHECKED_IN = 'NOT_CHECKED_IN',
  NOT_SYNCED = 'NOT_SYNCED',
}

export interface TripModalGroupRef {
  openClockInModal: () => void;
  openTripInfoModal: (type: TripInfoTaskType) => void;
}
export interface AddCustomerModalGroupRef {
  openLocationModal: () => void;
  openSuccessModal: () => void;
  openFilterModal: () => void;
}

export enum CustomerListActionType {
  NO_TYPE = 'null',
  SEND_LEDGER = 'send-ledger',
  CREATE_ORDER = 'create-order',
  COLLECT_PAYMENT = 'collect-payment',
  UPLOAD_INVOICE = 'upload-invoice',
  UPLOAD_DISPATCH_NOTE = 'upload-dispatch-note',
}

export enum SendSelectedType {
  DISPACH_NOTE = 'dispatchNote',
  PAYMENT = 'payment',
  ORDER = 'order',
}

export type MediaActiveModal =
  | 'NONE'
  | 'MEDIA_ACTIONS'
  | 'MEDIA_UPLOAD'
  | 'IMAGE_PREVIEW';
