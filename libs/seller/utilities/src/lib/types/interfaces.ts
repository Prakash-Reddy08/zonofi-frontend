import { PnGcmMessageType } from '@zonofi/shared';
// import { Message } from '@zonofi/seller-rtk-store';

export interface UnpaidInvoiceItem {
  id: string;
  amount: number;
  invoiceNumber: string;
  date: string;
  days: string;
}

export interface DueByRouteRecords {
  dueDate: string;
  workspaceId: string;
  routeId: string;
  routeName: string;
  routeLineage: any;
  dueAmount: number;
  noOfDueInvoices: number;
  noOfCustomers: number;
}

export interface PubNubMessage {
  type: string;
  entity: Entity;
  pn_gcm?: PnGcm;
}

export interface Entity {
  contentUrl?: string;
  status: string;
  contentType: string;
  received?: boolean;
  text: string;
  channelID: string;
  senderID: string;
  localPath?: string;
  messageType: string;
  system: boolean;
  user: User;
  data: any;
  _v?: string;
  isChannel: boolean;
  messageSubType?: string;
  _id: string;
  storageStatus?: string;
  createdAt: number;
  additionalInfo?: any[];
  location?: any[];
  repliedFor?: string;
}

export interface User {
  city: any;
  subtitle: any;
  firstName: string;
  mobile?: string;
  lastName?: string;
  email?: string;
  userType?: string;
  address: any;
  profilePic?: string;
  id: string;
  isTappitUser?: boolean;
  systemLastName?: string;
  systemFirstName?: string;
  workspaceId?: string;
  inPhoneBook?: boolean;
  lastAccessedTime?: number;
}

export interface Data {
  userName?: string;
  addInfo?: any;
  channelType?: string;
  headerSubText?: string;
  eventType?: string;
  entity?: string;
  workspaceId?: string;
  date?: string;
  message?: string;
  profilePic?: string;
  id?: string;
}

export interface AddInfo {
  status: string;
  taxAmount?: number;
  claimYear?: string;
  nonClaimedActivityCount?: number;
  claimId?: string;
  claimCode?: string;
  channelId: string;
  inviteId: string;
  claimedActivityCount?: number;
  principalWorkspaceId: string;
  invoiceRefNumber?: string;
  claimLockTime?: string;
  claimedAmount?: number;
  totalAmount?: number;
  claimActivityCount?: number;
  channelName: string;
  claimMonth?: string;
  claimSubmissionDate?: string;
  totalWithTax?: string;
  refOrderNumber?: string;
  suggestedOrderNumber?: string;
  orderId?: number;
  generationType?: string;
  eventTimestamp?: string;
  itemCount?: number;
  erpOrderNumber?: string;
  orderDate?: string;
  billingRefNumber?: string;
}

export interface PnGcm {
  notification: Notification;
  android: Android;
  data: Data;
}

export interface Notification {
  body: string;
  color: string;
  priority: string;
  importance: string;
  title: string;
}

export interface Android {
  priority: string;
  importance: string;
}

export interface Params {
  channelId: string;
}

// export interface ChannelMessagesUpdateOrAddProps {
//   messages: Message[];
//   updateCount: boolean;
//   channelID: string;
//   channelMsgType?: string;
//   userId?: string;
// }
// export interface ChannelMessagesDeleteProps {
//   channelID: string;
//   messagesMap: Message[];
//   deleteForEveryone: boolean;
// }

export interface PushNotificationData {
  title: string;
  userMobile: string;
  systemFirstName: string;
  path: string;
  params: string;
  messageType: PnGcmMessageType;
  body: string;
  userId: string;
  imgUrl: string;
  addInfo?: NavigationParams;
}

export interface NavigationParams {
  infoId?: string;
  clientInfoBuyerName?: string;
  infoChannelId?: string;
  infoOrderId?: string;
  infoPartyWorkspaceId?: string;
  infoPartyType?: string;
  infoClaimId?: string;
  infoInviteId?: string;
  infoPrincipalWorkspaceId?: string;
  channelId?: string;
}

export type loggedInUserType =
  | 'principal'
  | 'distributor'
  | 'cfa'
  | 'support'
  | 'super-admin'
  | 'sales';

export interface MessageAdditionalInfo {
  channelId: string;
  senderId: string;
}

export interface PaymentAdditionalInfo {
  mode: string;
  amount: string;
  collectedBy: string;
  id: string;
  type: string;
}
