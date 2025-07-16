export interface FetchEventRes {
  id: string;
  workspaceId: string;
  event: string;
  occurrenceCount: number;
  createdBy: string;
  lastUpdatedBy: string;
  createdDate: string;
  updatedDate: string;
  creatorId: string;
  creatorFirstName: string;
  creatorLastName: string;
  creatorEmail: string;
  lastUpdaterId: string;
  lastUpdaterFirstName: string;
  lastUpdaterLastName: string;
  lastUpdaterEmail: string;
}

export type FetchEventResponse = FetchEventRes[];

export interface FetchEventRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    events: string[];
  };
}

export interface MixpanelEventResponse {}

export interface MixpanelEvnetRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: { eventType: string; event: EventData };
}

interface EventData {
  user_id: string;
  email: string;
  name: string;
  sellerWorkspaceId: string;
  id: string;
  teamOwnerInviteId: string;
  spaceName: string;
  code: string;
  location: [number, number];
  address: string | null;
  userId: string;
  profilePic: string | null;
  timeZone: string;
  isBuyer: boolean | null;
  isSeller: boolean;
  businessCategory: string | null;
  industry: string | null;
  defaultCurrencyCode: string;
  isoLanguageCode: string;
  isoCountryCode: string;
  businessDetails: BusinessDetails;
  role: string | null;
  isSelfService: boolean;
  isSellerTeamOwner: boolean;
  user: User;
  gstValidityEndDate: string | null;
  balance: string;
  firstName: string;
  lastName: string | null;
  mobile: string;
  city: string | null;
  otp: string;
  emailOTP: string;
  contentType: string;
  isVerified: boolean;
  isProfileUpdate: boolean;
  token: string;
  refreshToken: string;
  integrationToken: string | null;
  subtitle: string | null;
  registeredOn: string;
  createdAt: string;
  updatedAt: string;
  userType: string | null;
  isBotUser: boolean;
  autoPopulateOTP: boolean;
  isEmailVerified: boolean;
  companyName: string;
  referenceCode: string | null;
  companyEmail: string;
  gstin: string;
  businessPAN: string | null;
  physicalAddress: PhysicalAddress;
  gstPortalUserName: string | null;
  gstPortalPassword: string | null;
  legalName: string;
  workspaceId: string;
  createdDate: string;
  updatedDate: string;
  isSandBox: boolean;
  isAutoInvoiceComm: boolean;
  communicationHierarchy: string;
  routeHierarchy: string;
  companyRefCode: string;
}

interface BusinessDetails {
  id: string;
  companyName: string;
  referenceCode: string | null;
  companyEmail: string;
  gstin: string;
  businessPAN: string | null;
  mobile: string;
  physicalAddress: PhysicalAddress;
  gstPortalUserName: string | null;
  gstPortalPassword: string | null;
  legalName: string;
  workspaceId: string;
  createdDate: string;
  updatedDate: string;
  isSandBox: boolean;
  isAutoInvoiceComm: boolean;
  communicationHierarchy: string;
  routeHierarchy: string;
  companyRefCode: string;
}

interface PhysicalAddress {
  postcode: string;
  city: string;
  state: string;
  neighborhood: string;
  formatted: string;
  suburb: string;
}

interface User {
  firstName: string;
  lastName: string | null;
  mobile: string;
  city: string | null;
  role: string | null;
  otp: string;
  emailOTP: string;
  profilePic: string | null;
  contentType: string;
  address: string | null;
  email: string;
  isVerified: boolean;
  isProfileUpdate: boolean;
  token: string;
  refreshToken: string;
  integrationToken: string | null;
  subtitle: string | null;
  registeredOn: string;
  createdAt: string;
  updatedAt: string;
  id: string;
  userType: string | null;
  isBotUser: boolean;
  autoPopulateOTP: boolean;
  isEmailVerified: boolean;
}

export interface MixpanelTrackUserResponse {}

export interface MixpanelTrackUserRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    phoneNumber: string;
    gstin: string;
    tradeName: string;
    companyName: string;
    address: string;
    city: string;
    state: string;
    pinCode: string;
    contactName: string;
    email: string;
    gstValidTill: string;
    isEmail: boolean;
    userId: string;
  };
}

export interface UpsertEventResponse {
  success: boolean;
  message: string;
  data: {
    id: string;
    workspaceId: string;
    event: string;
    occurrenceCount: number;
    createdBy: string;
    lastUpdatedBy: string;
    createdDate: string;
    updatedDate: string;
  };
}

export interface UpsertEventRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    event: string;
  };
}

export interface JTBDTourData {
  title: string;
  groups: JTBDGroupData[];
}

export interface JTBDGroupData {
  title: string;
  order: number;
  items: JTBDItemData[];
}

export interface JTBDItemData {
  title: string;
  order: number;
  event: string;
  moduleId?: string;
  stepId?: string;
  isCompleted?: boolean;
  navigateUrl?: string;
  tooltipConfig?: string;
}

export type JTBDStatus = 'in-progress' | 'not-started' | 'completed';
