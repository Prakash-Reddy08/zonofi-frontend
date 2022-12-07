export interface Message {
  status: string;
  text?: string;
  cId: string; // Channel Id
  sId: string; // sender Id
  type: MessageType; // message type
  rFor?: string; // repliedFor
  _id: string;
  media?: Media[];
  data?: OrderMessage | ClaimMessage;
  cAt: number; //created at
  user?: MessagedUser;
  iId?: string; //Invite Id
  isInDB?: boolean;
  chnType: string; //channel Type
  _v: number; // version
  thId?: string; //Thread id
  sType?: string; //SubType
  sSts?: string; //storage status
  system?: boolean;
}
export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  DOCUMENT = 'document',
  CLMC = 'CLMC',
  ORDER = 'ORDR',
  CLAIM = 'CLM',
  CLAIMS = 'CLMS',
}
export interface Media {
  _id: string;
  cUrl: string; // content Url
  path: string; // local path
  sSts: string; // store status
  mime: string;
  cntType: string; //content Type
  isL: boolean; // Is Loading
  size: number;
  name: string;
  dstn: string; // destination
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
  totalWithTax: string;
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
}
export interface MessagedUser {
  fName: string;
  mbl: string;
  lName: string;
  id: string;
  wId: string; // Workspace ID
  avatar?: UserAvatar;
  email: string;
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
