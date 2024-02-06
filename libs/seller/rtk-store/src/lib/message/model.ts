import { MessageType, OrderStatusEnum, PnGcmMessageType } from '@zonofi/shared';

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
  data?: OrderMessage | ClaimMessage | DownloadMessage | MessageEnvelope;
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
  status: OrderStatusEnum;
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
  orderType: string;
  inviteId: string;
  poNumber: string;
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
