export interface TeamInviteResponse {
  message: string;
  teamInvites: TeamInvite[];
}

export interface TeamInvite {
  mobile: string;
  name: string;
  userId: string;
  employeeCode: string;
  userRole: string;
  id: string;
  inviteStatus: string;
  reportingManagerId: string;
  cityName: string;
  profilePic: string;
  address: string;
  email: string;
  customerGroups: any[];
  userType: string;
  createdDate: string;
  updatedDate: string;
  senderWorkspace: InviteSenderWorkspace;
}

export interface InviteSenderWorkspace {
  id: string;
  spaceName: string;
  userName?: string;
  profilePic: any;
  companyName?: string;
  address?: string | null;
  businessAddress?: BusinessAddress;
  gstin?: string | null;
}

export interface PrincipalInviteResponse {
  message: string;
  principalInvites: PrincipalInvite[];
}

export interface PrincipalInvite {
  id: string;
  phone: string;
  senderUserId: string;
  senderWorkspaceId: string;
  customerDetails: InvitePrincipalDetails;
  status: string;
  createdDate: Date;
  updatedDate: Date;
  inviteeUser: InviteeUser;
  senderWorkspace: InviteSenderWorkspace;
  isConflict?: boolean;
  mfaStatus: boolean;
  profilePic?: string;
}

export interface InviteDetails {
  id: string;
  inviteId: string;
  name: string;
  email: null;
  companyName: string;
  gstin: string;
  businessPAN: string;
  distributorCode: string;
  postalCode: string;
  physicalAddress: PhysicalAddress;
  token: string;
  cityId: string;
  districtId: string;
  cityName: string;
  createdDate: Date;
  updatedDate: Date;
  fulfillmentLocationCode: null;
  countryId: string;
  stateId: null;
}

export interface InvitePrincipalDetails {
  id: string;
  inviteId: string;
  name: string;
  email: string;
  companyName: string;
  gstin: string;
  businessPAN: string;
  distributorCode: string;
  postalCode: any;
  physicalAddress: PhysicalAddress;
  shippingAddress: any;
  distributorChannel: any;
  CSTNumber: any;
  telephone: any;
  token: string;
  cityId: any;
  districtId: any;
  cityName: any;
  createdDate: string;
  updatedDate: string;
  dlExpiry: string;
  dlNumber: string;
  grossCreditLimit: any;
  creditLimitPeriod: any;
  tags: string;
  fulfillmentLocationCode: any;
  countryId: any;
  stateId: any;
  invite?: Invite;
}

interface PhysicalAddress {
  address1: string;
  address2: string;
}

export interface InviteeUser {
  mobile: string;
  firstName: string;
  lastName: null;
  city: null;
  email: string | null;
  id: string;
  userType: string;
  profilePic: string;
  subtitle: null;
  address: null;
}

export interface BusinessAddress {
  apartment: string;
  neighborhood: string;
  suburb: string;
  city: string;
  state: string;
  postcode: string;
}

export interface AcceptInviteResponse {
  success: boolean;
}

export interface CustomerInviteRequest {
  inviteId: string;
  includeInviteDetails?: boolean;
}

export interface CustomerInviteResponse {
  id: string;
  inviteId: string;
  status: string;
  userType: null | string;
  state: any;
  isMobile: boolean;
  seller: InviteSeller;
  buyer: InviteBuyer;
  inviteDetails?: CustomerInviteDetails;
}

export interface InviteSeller {
  workspaceId: string;
  name: string;
  shortName: string;
  address: null | string;
  phone: string;
  userId: string;
}

export interface InviteBuyer {
  workspaceId: null | string;
  name: string;
  address?: any;
  phone: string;
  email: string;
  customerCode: string;
  userId?: string;
}

export interface CustomerInviteDetails {
  companyName: string;
  gstin: string;
  physicalAddress: PhysicalAddress;
  cityName: string;
  postalCode: string;
  dlNumber: string;
  dlExpiry: string;
  state?: StateDetails;
}

export interface StateDetails {
  id: string;
  createdDate: any;
  updatedDate: string;
  name: string;
  stateCode: string;
  isoCode: any;
  gstStateCode: string;
}

export interface PrincipalInviteObject {
  address: null;
  businessPAN: string | null;
  companyName: string | null;
  createdDate: string | null;
  customerGroups: any;
  distributorCode: string | null;
  gstin: string | null;
  physicalAddress: string | null;
  postalCode: string | null;
  profilePic: null;
  senderUserId: string | null;
  senderWorkspaceId: string | null;
  spaceName: null;
  status: string | null;
  success: string | null;
  updatedDate: string | null;
  workspaceMembersCount: number;
  name: string | null;
  phone: string | null;
  id: string | null;
  stateId: string | null;
  countryId: string | null;
  email: string | null;
  cityName: string | null;
}

interface Invite {
  id: string;
  phone: string;
  phone2: string;
  inviteType: string;
  userType: any;
  isActive: boolean;
  isArchive: boolean;
  senderUserId: string;
  invitedUserId: string;
  senderWorkspaceId: string;
  invitedWorkspaceId: string;
  status: string;
  createdDate: string;
  updatedDate: string;
}

export interface MergeWorkspacesByGSTRequest {
  phone: string;
  inviteId: string;
  email: string;
}

export interface AcceptInviteRequest {
  inviteId: string;
  workspaceId: string;
  phoneNumber?: string;
}

export interface ChannelMemberInvite {
  channelId: string;
  principalWorkspaceId: string;
}
