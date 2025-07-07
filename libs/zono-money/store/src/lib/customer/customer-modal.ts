export interface GetActiveCustomersRequest {
  sellerWorkspaceId: string;
  pageNo: number;
  pageSize: number;
  startDate: string;
  endDate: string;
}

export interface GetActiveCustomersResponse {
  activeUsers: ActiveCustomer[];
  pagination: Pagination;
}

export interface ActiveCustomer {
  phone: string;
  wabaId: string;
  workspaceId: string;
  inviteId: string;
  firstMessageOfMonth: string;
  lastMessageOfMonth: string;
  messageCount: number;
  customerName: string;
}

export interface Pagination {
  pageNo: number;
  pageSize: number;
  totalCount: number;
  startRecord: number;
  endRecord: number;
}

export interface ExludeActiveCustomerRequest {
  sellerWorkspaceId: string;
  exclude: boolean;
  inviteIds: string[];
}

export interface CustomerDetailRequest {
  sellerWorkspaceId: string;
  inviteId: string;
  includeInactive: boolean;
  includeCFA?: boolean;
}

export interface DocumentRequestHub {
  workspaceId: string;
  documentType: string;
  entityId?: string;
  mimeType?: string;
  subType?: string;
  sequenceNo?: string | number;
  defaultQr?: string;
  teamMemberId?: string;
  userName?: string;
}

export interface CustomerDetailResponse {
  id: string;
  inviteId: string;
  name: string;
  sellerWorkspaceImage: string;
  email: string;
  companyName: string;
  gstin: string;
  businessPAN: string;
  distributorCode: string;
  postalCode: string;
  importSource: string;
  location: {
    lat: number;
    lng: number;
  };
  physicalAddress: { address1: string; address2: string };
  shippingAddress: {
    shippingAddress1: string;
    shippingAddress2: string;
    pincode: string;
    city: string;
    state: string;
    countryCode: string;
  };
  distributorChannel: string;
  CSTNumber: string;
  telephone: string;
  token: string;
  cityId: string;
  districtId: string;
  cityName: string;
  createdDate: string;
  updatedDate: string;
  grossCreditLimit: number;
  creditLimitPeriod: number;
  tags: any;
  fulfillmentLocationCode: string;
  countryId: string;
  stateId: string;
  languageCode: string;
  stateDetails?: {
    id: string;
    createdDate: string | null;
    updatedDate: string;
    name: string;
    stateCode: string;
    isoCode: string | null;
    gstStateCode: string;
  };
  cfa: Cfa[];
  invite: Invite;
  waConfig: {
    wabaId: string;
    whatsappPhoneNoId: string;
    whatsappPhoneNo: string;
    provider: string;
    isDefault: boolean;
  };
  workspace: {
    id: string;
    spaceName: string;
    location: string;
    address: string;
  };
  priceLists: CustomerPriceList[];
  routes: {
    id: string;
    channelName: string;
    type: string;
    folderId: string;
  }[];
  segments: {
    id: string;
    channelName: string;
    type: string;
    folderId: string;
  }[];
  teamMembers: {
    id: string;
    name: string;
    customerId: string;
    mobile: string;
    userType: string;
    roles: string[];
  }[];
}

export interface Cfa {
  id: string;
  salesOrg: string;
  cfaCode: string;
  name: string;
  divisions: {
    id: string;
    name: string;
    code: string;
    isActive: boolean;
  }[];
}

export interface Invite {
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

export interface CustomerPriceList {
  id: string;
  createdDate: string;
  updatedDate: string;
  name: string;
  code: string;
  type: any;
  criteria: string;
  isActive: boolean;
  isArchived: boolean;
  startDate: string;
  endDate: string;
  channelId: number;
}

export interface CustomerListRequest {
  includeWorkspaceMembers?: number;
  includeCustomerGroupAssignments?: number;
  includeTeamCustomersMapping?: boolean;
  pageNo?: number;
  pageSize?: number;
  workspaceId: string;
  searchKey?: string;
  status?: boolean;
  isActive?: boolean;
}

export interface CustomerListResponse {
  customers?: any[];
  totalCount: number | null;
  startRecord: number | null;
  endRecord: number | null;
}

export interface CustomersData {
  id: string;
  name: string;
  mobile: string;
  phone: string;
  senderUserId: string;
  senderWorkspaceId: string;
  invitedWorkspaceId: string;
  status: string;
  isActive: number;
  createdDate: string;
  updatedDate: string;
  gstin: string;
  wgstin: string;
  businessPAN: any;
  distributorCode: string;
  postalCode: string;
  physicalAddress: string;
  companyName: string;
  stateId: string;
  countryId: string;
  cityName: string;
  email: string;
  grossCreditLimit: number;
  creditLimitPeriod: number;
  telephone: string;
  CSTNumber: string;
  distributorChannel: string;
  stateName: string;
  stateCode: string;
  cityCode: string;
  shippingAddress: string;
  cfaCount: number;
  divisionCount: string;
  teamMemberCount: number;
  routes: {
    id: string;
    name: string;
    parentId: string;
    customerGroupType: string;
  }[];
  customer_segment: {
    id: string;
    name: string;
    parentId: string;
    customerGroupType: string;
  }[];
  attributeValues: any;
}
