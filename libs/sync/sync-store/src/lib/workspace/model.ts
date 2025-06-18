import { User } from '../auth';

export interface Workspace {
  id: string;
  spaceName: string;
  code: string;
  location: null;
  address: null;
  userId: string;
  createdDate: null;
  updatedDate: string;
  updatedBy: null;
  profilePic: null;
  timeZone: string;
  isBuyer: boolean;
  isSeller: boolean;
  defaultCurrencyCode: string;
  gstValidityEndDate?: string;
  isoLanguageCode: null;
  isoCountryCode: null;
  businessDetails: BusinessDetails;
  user: User;
  workspaceMembers: WorkspaceMember[];
  client: Client[];
  role: Role;
}

export interface BusinessDetails {
  id: string;
  companyName: string;
  referenceCode: null;
  companyEmail: string;
  gstin: string;
  businessPAN: null;
  mobile: null;
  physicalAddress: PhysicalAddress;
  gstPortalUserName: null;
  legalName: string;
  workspaceId: string;
  createdDate: string;
  updatedDate: string;
  isSandBox: boolean;
  isAutoInvoiceComm: boolean;
  communicationHierarchy: null;
  routeHierarchy: null;
  companyRefCode: string;
}

export interface PhysicalAddress {
  postcode: string;
  city: string;
  state: string;
  neighborhood: string;
  formatted: string;
  suburb: string;
}

export interface Client {
  id: string;
  principalWorkspaceId: string;
  clientWorkspaceId: string;
  spaceName: string;
  profilePic: null;
  address: Address | null;
  createdDate: string;
  updatedDate: string;
  channels: any[];
}

export interface Address {
  formatted: string;
  state?: string;
  country: Country;
  city: string;
  postcode: string;
}

export enum Country {
  India = 'India',
}

export enum Role {
  Admin = 'admin',
  Member = 'member',
}

export interface WorkspaceMember {
  id: string;
  userId: string;
  userRole: Role;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
}
