import { Channel } from '../channels';

export interface Workspace {
  id: string;
  spaceName: string;
  location: number[];
  address?: Address;
  userId: string;
  createdDate: string;
  updatedDate: string;
  updatedBy: string;
  profilePic: string;
  timeZone: string;
  defaultCurrencyCode: string;
  isoLanguageCode: string;
  isoCountryCode: string;
  businessDetails?: WorkSpaceBusinessDetails;
  workspaceMembers: WorkspaceMember[];
  channels: Channel[];
  client: Client[];
  principal: Principal[];
  role: string;
  isBuyer: boolean | null;
  isSeller: boolean | null;
  isInZonoMoney?: boolean;
  isPaymentInvoicesAvailable?: boolean;
}

export interface Address {
  neighborhood?: string;
  suburb?: string;
  city?: string;
  state_district?: string;
  state?: string;
  country?: string;
  postcode?: string;
  formatted?: string;
}

export interface WorkSpaceBusinessDetails {
  id: string;
  companyName: string;
  companyEmail: string;
  gstin: string;
  businessPAN: string;
  mobile: string;
  physicalAddress: PhysicalAddress;
  gstPortalUserName: string;
  legalName: string;
  workspaceId: string;
  createdDate: string;
  updatedDate: string;
  isSandBox: boolean;
  isAutoInvoiceComm: boolean;
  communicationHierarchy: string;
  routeHierarchy: string;
  spaceName?: string;
  companyRefCode?: string;
}

export interface PhysicalAddress {
  apartment: string;
  neighborhood: string;
  suburb: string;
  city: string;
  state: string;
  country: string;
  postcode: string;
  formatted?: string;
}

export interface WorkspaceMember {
  id: string;
  userId: string;
  userRole: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
}

export interface WorkspaceChannel {
  id: string;
  channelName: string;
  linkedWorkspaceId: string;
  accessType: string;
  profilePic: string;
  contentType?: string;
  createdDate?: string;
  updatedDate: string;
  updatedBy: string;
  workspaceId: string;
  description: string;
  ownerId?: string;
  isDefault: boolean;
  customerGroupId: string;
  groupsId: string;
  appId: string;
  parentChannelId: string;
  channelType: string;
  channelSubType: string;
}

export interface Client {
  id: string;
  principalWorkspaceId: string;
  clientWorkspaceId: string;
  spaceName: string;
  profilePic: string;
  createdDate: string;
  updatedDate: string;
  channels: string[];
}

export interface Principal {
  id: string;
  principalWorkspaceId: string;
  clientWorkspaceId: string;
  spaceName: string;
  profilePic: string | null;
  address: string;
  createdDate: string;
  updatedDate: string;
  channels: Channel[];
  inviteId: string;
  dlNumber?: string;
  dlExpiry?: string;
  customerCode?: string;
  teamMember?: {
    name: string;
    mobile: string;
    profilePic: string;
  };
}

export interface Channel2 {
  id: string;
  channelName: string;
  linkedWorkspaceId: string;
  accessType: string;
  profilePic: string;
  contentType: string;
  createdDate: string;
  updatedDate?: string;
  updatedBy: string;
  workspaceId: string;
  description?: string;
  ownerId?: string;
  isDefault: boolean;
  customerGroupId?: string;
  groupsId: string;
  appId?: string;
  parentChannelId?: string;
  channelType: string;
  channelSubType: string;
  membersCount: number;
}

export interface WorkspacePostRequest {
  isoCountryCode?: string;
  defaultCurrencyCode?: string;
  timeZone?: string;
  address?: Address;
  companyName: string;
  location?: string[];
  gstin?: string;
  spaceName: string;
  companyEmail?: string;
  principal?: string[];
}

export interface UploadWorkspaceDocumentRequest {
  workspaceId: string;
  documentType: string;
  entityId: string;
  mimeType?: string;
  subType: string;
  sequenceNo: string;
}
export interface DocumentResponse {
  url: string;
  sequenceNo: string;
  subType: string;
}

export type DocumentRequest = UploadWorkspaceDocumentRequest;
