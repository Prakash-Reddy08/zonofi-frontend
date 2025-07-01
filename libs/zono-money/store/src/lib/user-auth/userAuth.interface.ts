export enum ScreenOrientationType {
  LANDSCAPE = 'landscape-primary',
  PORTRAIT = 'portrait-primary',
}

export interface ValidateGstInResponse {
  firm_name: string;
  address: UserAddress;
  valid_till: string;
  gstin_number: string;
}

interface UserAddress {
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

export interface Workspace {
  id: string;
  teamOwnerInviteId: string;
  spaceName: string;
  code: string;
  location: null;
  address: null;
  userId: string;
  profilePic: string;
  timeZone: string;
  isBuyer: null;
  isSeller: boolean;
  businessCategory: null;
  industry: null;
  defaultCurrencyCode: string;
  isoLanguageCode: string;
  isoCountryCode: string;
  businessDetails: BusinessDetails;
  role: string;
  isSelfService: boolean;
  isSellerTeamOwner: boolean;
  user: User;
  gstValidityEndDate: null | string;
  balance?: string;
}

interface User {
  firstName: string;
  lastName: string;
  mobile: string;
  city: null;
  role: null;
  otp: string;
  emailOTP: string;
  profilePic: null;
  contentType: string;
  address: null;
  email: string;
  isVerified: boolean;
  isProfileUpdate: boolean;
  token: string;
  refreshToken: string;
  integrationToken: null;
  subtitle: null;
  registeredOn: string;
  createdAt: string;
  updatedAt: string;
  id: string;
  userType: null;
  isBotUser: boolean;
  autoPopulateOTP: boolean;
  isEmailVerified: boolean;
}

interface BusinessDetails {
  id: string;
  companyName: string;
  referenceCode: null;
  companyEmail: string;
  gstin: string;
  businessPAN: null;
  mobile: string;
  physicalAddress: PhysicalAddress;
  gstPortalUserName: null;
  gstPortalPassword: null;
  legalName: string;
  workspaceId: string;
  createdDate: string;
  updatedDate: string;
  isSandBox: boolean;
  isAutoInvoiceComm: boolean;
  communicationHierarchy: null | string;
  routeHierarchy: null | string;
  companyRefCode: string;
}

interface PhysicalAddress {
  postcode: string;
  city: string;
  state: string;
  neighborhood: string;
  formatted: string;
  suburb: string;
  pinCode: string;
}
