import { MessageType } from '@zonofi/shared';
import {
  UUIDMetadataObject,
  ChannelMetadataObject,
  ObjectCustom,
  FetchMessagesResponse,
} from 'pubnub';

export type Themes =
  | 'light'
  | 'dark'
  | 'support'
  | 'support-dark'
  | 'event'
  | 'event-dark';

export type ChannelEntity = ChannelMetadataObject<ObjectCustom>;

export type UserEntity = UUIDMetadataObject<ObjectCustom>;

export type ChannelEntityWithMembership = ChannelEntity & {
  membership?: ObjectCustom;
};

export type UserEntityWithMembership = UserEntity & {
  membership?: ObjectCustom;
};

export interface MessageEnvelope {
  channel?: string;
  message: MessagePayload;
  timetoken: string | number;
  messageType?: string | number;
  publisher?: string;
  uuid?: string;
  meta?: {
    [key: string]: unknown;
  };
  actions?: {
    [type: string]: {
      [value: string]: Array<{
        uuid: string;
        actionTimetoken: string | number;
      }>;
    };
  };
}

// export interface MessagePayload {
//   id: string;
//   type?: string;
//   text?: string;
//   sender?: UUIDMetadataObject<ObjectCustom>;
//   attachments?: Array<ImageAttachment | LinkAttachment>;
//   createdAt?: string;
//   files?: MessageFile[];
//   [key: string]: unknown;
// }

export interface PubNubMessage {
  entity: MessagePayload;
  type: 'ChatMessage';
  pn_gcm: PnGcm;
}

export interface MessagePayload {
  status?: string;
  text?: string;
  /**
   * Channel Id.
   */
  cId: string;
  /**
   *  sender Id.
   */
  sId: string;
  /**
   *  message type.
   */
  type: MessageType;
  /**
   *  repliedFor.
   */
  rFor?: string;
  _id: string;
  media?: Media[];
  data?: OrderMessage | ClaimMessage | DownloadMessage;
  /**
   *  Created At.
   */
  cAt: number;
  user?: UserData;
  /**
   *  Invite Id.
   */
  iId?: string;
  isInDB?: boolean;
  /**
   * channel Type.
   */
  chnType: string;
  /**
   *  version.
   */
  _v: number;
  /**
   *  Thread id.
   */
  thId?: string;
  /**
   *  SubType.
   */
  sType?: string;
  /**
   *  storage status.
   */
  sSts?: string;
  system?: boolean;
}
export enum MessageContentType {
  TEXT = 'text',
  IMAGE = 'image',
  DOCUMENT = 'document',
  CLMC = 'CLMC',
  ORDER = 'ORDR',
  CLAIM = 'CLM',
  CLAIMS = 'CLMS',
  CLMA = 'CLMA',
}

export interface PnGcm {
  data: PnGcmData;
  android?: Android;
}

export interface DownloadMessage {
  downloadContentType: string;
  fileName: string;
  id: string;
  workspaceId: string;
}
export interface PnGcmData {
  notification: Notification | string;
  eventDate: string;
  eventId: string;
  eventType?: EventType;
  messageType: MessageTypeEnum;
  messageSubType?: MessageTypeEnum;
  inviteId?: string;
  customerName?: string;
  workspace?: MessageWorkspace;
  addInfo:
    | PaymentAdditionalInfo
    | OrderAdditionalInfo
    | BatchAdditionalInfo
    | SettlementAdditionalInfo
    | ClaimAdditionalInfo
    | MessageAdditionalInfo
    | string
    | WorkspaceInviteAdditionalInfo
    | WorkspaceMemberUpdateAdditionalInfo;
}

export interface WorkspaceInviteAdditionalInfo {
  isTeams: boolean;
}
export interface WorkspaceMemberUpdateAdditionalInfo {
  isAdmin: boolean;
  channelId: string;
}

export interface MessageWorkspace {
  id: string;
  name: string;
}
export interface Android {
  priority: string;
  importance: string;
}

export interface Notification {
  body: string;
  title: string;
}

export interface MessageAdditionalInfo {
  channelId: string;
  senderId: string;
}

export enum EventType {
  Customer = 'customer',
  Invoice = 'invoice',
  Order = 'order',
  Payment = 'payment',
  Claim = 'claim',
  Ledger = 'ledger',
  Settlement = 'settlement',
}

export interface SettlementAdditionalInfo {
  paymentMode: string;
  amount: string;
  collectedBy: string;
  utr: string;
  transId: string;
}
export interface ClaimAdditionalInfo {
  claimId: string;
  claimCode: string;
  amount: number;
  status: ClaimStatus;
  principalId: string;
  principalName: string;
  createdBy: string;
  year: string;
  month: string;
}

//Time Being Model Name has to be
export interface PaymentAdditionalInfo {
  mode: string;
  amount: string;
  collectedBy: string;
  id: string;
  type: string;
}

export interface BatchAdditionalInfo {
  count: number;
  otherCount: number;
  batchType: BatchType;
}

export interface OrderAdditionalInfo {
  channelId: string;
  orderId: string;
  status: OrderStatus;
  erpOrderNo: string;
  refOrderNo: string;
  suggestedValue: number;
  orderValue: number;
  principalId: string;
  principalName: string;
  billNo: string;
  createdBy: string;
}
export enum BatchType {
  CUSTOMERS = 'customers',
  INVOICES = 'invoices',
  PAYMENTS = 'payments',
  LEDGERS = 'ledgers',
  ORDERS = 'orders',
  CLAIMS = 'claims',
}

export enum ClaimStatus {
  INITIATED = 'INIT',
  DRAFT = 'DFT',
  SUBMITTED = 'FNZ',
  ABI_APPROVED = 'AA',
  ABI_REJECTED = 'AR',
  FT_REJECTED = 'VTR',
  FT_APPROVED = 'VTA',
  CREDIT_NOTE_GEN = 'CNI',
  RE_FINAILIZED = 'RFNZ',
}

export enum OrderStatus {
  CREATED = 'Created',
  ADDING_ITEMS = 'AddingItems',
  ARRANGING_PAYMENT = 'ArrangingPayment',
  PAYMENT_AUTHORIZED = 'PaymentAuthorized',
  PAYMENT_SETTLED = 'PaymentSettled',
  PARTIALLY_SHIPPED = 'PartiallyShipped',
  SHIPPED = 'Shipped',
  PARTIALLY_DELIVERED = 'PartiallyDelivered',
  MODIFYING = 'Modifying',
  ARRANGING_ADDITIONAL_PAYMENT = 'ArrangingAdditionalPayment',
  CANCELLED = 'Cancelled',
  CONFIRMED = 'Confirmed',
  BILLED = 'Billed',
  WAITING_FOR_CONFIRMATION = 'WaitingForCNF',
}

export interface Media {
  _id?: string;
  /**
   *  content Url.
   */
  cUrl?: string;
  /**
   *  local path.
   */
  path?: string;
  /**
   *  store status.
   */
  sSts?: string;

  mime?: string;
  /**
   *  content Type.
   */
  cntType: string;
  /**
   *  Is Loading.
   */
  isL?: boolean;

  size?: number;

  name: string;
  /**
   *  destination.
   */
  dstn?: string;

  /**
   *  channel Id.
   */
  cId?: string;
}

export interface ClaimMessage {
  status: string;
  taxAmount: number;
  profilePic: any;
  claimYear: string;
  nonClaimedActivityCount: number;
  claimId: string;
  claimCode: string;
  claimedActivityCount: number;
  principalWorkspaceId: string;
  invoiceRefNumber: any;
  claimLockTime: string;
  eventStatus: string;
  claimedAmount: number;
  totalAmount: number;
  claimActivityCount: number;
  claimMonth: string;
  claimSubmissionDate: any;
}

export interface OrderMessage {
  status: string;
  totalWithTax: number;
  refOrderNumber: string;
  suggestedOrderNumber: string;
  principalWorkspaceId: string;
  orderId: number;
  profilePic: any;
  generationType: string;
  eventStatus: string;
  eventTimestamp: string;
  itemCount: number;
  erpOrderNumber: string;
  orderDate: string;
  billingRefNumber: string;
  orderSaving: number;
}
export interface UserData {
  fName: string;
  mbl: string; // mobile Number
  lName: string;
  avatar?: UserAvatar;
  email: string;
  id: string;
}
export interface UserAvatar {
  mimeType: string;
  contentUrl: string;
  mediaID: string;
  localPath: string;
  isLoading: boolean;
  contentType: string;
  storageStatus: string;
}

export interface MessageFile {
  name: string;
  type: string;
  url?: string;
}

export interface FilePayload {
  message?: MessagePayload;
  file: FileAttachment;
}

export interface FileAttachment {
  id: string;
  name: string;
  url?: string;
}

export interface ImageAttachment {
  type: 'image';
  image: {
    source: string;
  };
}

export interface LinkAttachment {
  type: 'link';
  description?: string;
  title?: string;
  icon?: {
    source: string;
  };
  image: {
    source: string;
  };
  provider?: {
    name: string;
    url: string;
  };
}

export enum MessageTypeEnum {
  TIMELINE = 'TMLN',
  TEXT_MESSAGE = '',
  CHANNEL_MEMBER_CREATED = 'CLMC',
  CHANNEL_MEMBER_ADDED = 'CLMA',
  CHANNEL_MEMBER_REMOVED = 'CLMR',
  CHANNEL_MEMBER_UPDATED = 'CLMU',
  WORK_SPACE_MEMBER_UPDATED = 'WSMU',
  WORK_SPACE_INVITE_SENT = 'WSIS',
  WORK_SPACE_MEMBER_REMOVED = 'WSMR',
  TEXT = 'TEXT',
}

export interface RetryOptions {
  maxRetries: number;
  timeout: number;
  exponentialFactor: number;
}

export interface ProperFetchMessagesResponse extends FetchMessagesResponse {
  error: boolean;
  error_message: string;
  status: number;
  more?: {
    max: number;
    start: string;
    url: string;
  };
}
