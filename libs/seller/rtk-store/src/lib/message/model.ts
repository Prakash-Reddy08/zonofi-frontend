import { ChatActionType, MessageType, OrderStatusEnum, PnGcmMessageType } from '@zonofi/shared';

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
  actions?: MessageAction;
}

export interface MessageAction {
  [type: string]: {
    [value: string]: Array<{
      uuid: string;
      actionTimetoken: string | number;
    }>;
  };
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
  data?:
    | OrderMessage
    | ClaimMessage
    | DownloadMessage
    | MessageEnvelope
    | PriceListMessageItem[]
    | File
    | any;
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
  sType?: MessageType;
  /**
   *  storage status.
   */
  sSts?: string;
  system?: boolean;
  pn_gcm?: PnGcm;
  source?: string;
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

export interface OrderMessage {
  docNumber: null;
  status: string;
  cfaId: string;
  isUserEvent: boolean;
  eventType: string;
  entityName: string;
  userId: string;
  customerWorkspaceId: string;
  sellerDetails: BuyerDetailsClass;
  workspaceId: string;
  buyerDetails: BuyerDetailsClass;
  entityId: string;
  addInfo: OrderMessageAddInfo;
}

export interface OrderMessageAddInfo {
  status: OrderStatusEnum;
  totalWithTax: number;
  refOrderNumber: string;
  cfaId: string;
  orderValue: number;
  ownerDetails: OwnerDetailsClass;
  orderId: number;
  inviteId: string;
  principalWorkspaceId: string;
  poNumber: string;
  orderSaving: number;
  eventTimestamp: null;
  appId: string;
  erpOrderNumber: null;
  orderType: string;
  userDetails: OwnerDetailsClass;
  itemCount: number;
  generationType: null;
  orderDate: Date;
  suggestedOrderNumber: null;
}

export interface OwnerDetailsClass {
  city: null;
  contentType: string;
  firstName: string;
  mobile: string;
  lastName: null;
  id: string;
  userType: string;
  address: null;
  subtitle: null;
  profilePic: null;
  email: string;
}

export interface BuyerDetailsClass {
  userIds: string[];
  inviteId?: string;
  workspace: string;
  workspaceName: string;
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

export interface DownloadMessage {
  downloadContentType: string;
  fileName: string;
  id: string;
  workspaceId: string;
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

export interface PnGcm {
  data: Data;
  android: Android;
}

interface Android {
  priority: string;
  importance: string;
}

interface Data {
  notification: Notification;
  eventDate: string;
  eventId: string;
  messageType: PnGcmMessageType;
  inviteId: string;
  customerName: string;
  addInfo: AddInfoChannelInfo | any;
}

export interface AddInfoChannelInfo {
  channelName: string;
  channelId: string;
  emojiId: string;
}

interface Notification {
  title: string;
  body: string;
}

export interface PriceListMessageItem {
  id: number;
  price: number;
  minOrderQty: number;
  taxCategory: string;
  sku: string;
  name: string;
  promotion: string;
  isActive: boolean;
}

export interface InvoiceListMessageItem {
  id: string;
  docNumber: string;
  dueDate: string;
  invoiceAmount: number;
}

export interface SchemeListMessage {
  id: number;
  pts: number;
  title: string;
  sku: string;
  minimumQty: number;
}

export interface ActionDrawer {
  open: boolean;
  type: ChatActionType;
  suggestions?: string[];
  timetoken?: string;
  orderId?: number;
  customerId?: string;
}