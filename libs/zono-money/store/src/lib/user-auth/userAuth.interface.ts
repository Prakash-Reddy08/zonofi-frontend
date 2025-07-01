export enum AppType {
  ZONOFI = 'zonofi',
  FIELD_COLLECTION = 'fc',
  SELLER = 'seller',
}

export enum ScreenOrientationType {
  LANDSCAPE = 'landscape-primary',
  PORTRAIT = 'portrait-primary',
}

export interface UserAuthResponse {
  address: string;
  city: string;
  contentType: string;
  email: string;
  firstName: string;
  id: string;
  integrationToken: string;
  isVerified: boolean;
  lastName: string;
  mobile: string;
  profilePic: string;
  refreshToken: string;
  registeredOn: string;
  role: string;
  subtitle: string;
  systemFirstName: string;
  systemLastName: string;
  token: string;
  userType: string;
  workspace?: Workspace;
  appType?: AppType;
}

export interface Workspace {
  id: string;
  spaceName: string;
  location: number[];
  address?: any;
  userId: string;
  createdDate: Date;
  updatedDate: Date;
  updatedBy?: any;
  profilePic?: any;
  timeZone: string;
  defaultCurrencyCode: string;
  isoLanguageCode?: any;
  isoCountryCode: string;
}

export interface SendOtpResponse {
  status: string;
  attemptsLeft: number;
  loginAttemptsLeftmessage: string;
  otp: number;
  message?: string;
}

export interface UserTokens {
  token: string;
  refreshToken: string;
}

export interface RewardNotification {
  userId: string;
  workspaceId: string;
  transaction_id: string;
  mobile: string;
  entity: string;
  action: string;
  data: amountData;
}
export interface amountData {
  amount: number;
  payoutStatus: string;
}

export interface ValidateGstInResponse {
  firm_name: string;
  address: UserAddress;
  valid_till: string;
  gstin_number: string;
}

export interface UserAddress {
  bnm: string;
  st: string;
  loc: string;
  bno: string;
  dst: string;
  lt: string;
  locality: string;
  pncd: string;
  landMark: string;
  stcd: string;
  geocodelvl: string;
  flno: string;
  lg: string;
}

export interface ValidateGstInRequest {
  gstNumber: string;
  sellerWorkspaceId: string;
  skipWorkspaceCheck?: boolean;
  customerId: string;
}

export interface DocumentResponse {
  url: string;
  sequenceNo: string;
  subType: string;
}

export interface DocumentRequest {
  workspaceId: string;
  documentType: string;
  entityId: string;
  mimeType?: string;
  subType: string;
  sequenceNo?: string;
}

export interface RecordEngagementRequest {
  sellerWorkspaceId: string;
  workspaceId: string;
  customerId: string;
  campaignId: string;
}

export interface RecordEngagementResponse {
  message: string;
}
