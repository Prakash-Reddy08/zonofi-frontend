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

export interface Message {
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
  data: Data;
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

export interface ImageFile {
  contentUrl: string;
  mime: string;
  path: string;
  size?: number;
}

export interface Media {
  channelID: string;
  channelType: string;
  contentType: string;
  contentUrl: string;
  isLoading: boolean;
  localPath: string;
  mediaID: string;
  messageID: string;
  mimeType: string;
  size?: number;
  storageStatus: string;
}

export interface FinalDataFile {
  uri: string | ArrayBuffer | null;
  name: string;
  file: File;
  lastModified: number;
  size: number;
}

export interface FinalDataFileEx {
  data: string;
  name: string;
}
