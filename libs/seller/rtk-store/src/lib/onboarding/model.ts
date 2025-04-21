export interface CreateUserRequest {
  firstName: string;
  id: string;
  email?: string;
}

export interface CreateUserResponse {
  firstName: string;
  id: string;
  email?: string;
  updatedAt?: string;
  isProfileUpdate?: boolean;
  mobile?: string;
  workspaceRoles: any;
  role?: string;
}

export interface InviteViaEmailRequest {
  inviteId: string;
  senderWorkspaceId: string;
  reInviteType?: string;
}

export interface InviteViaEmailResponse {
  success: boolean;
}

export interface ERPRequest {
  workspaceId: string;
  erpName: string;
  erpVersion: string;
}

export interface ERPResponse {
  erpDetails: ERPDetails;
  status: string;
  statusCode: number;
}

export interface ERPDetails {
  erpName: string;
  erpVersion: string;
  workspaceId: string;
  id: string;
  createdDate: Date;
  updatedDate: Date;
}

export interface ShareInviteResponse {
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
  inviteId: string;
  inviteDetails: InviteDetails;
}

interface InviteDetails {
  id: string;
  inviteId: string;
  name: string;
  email: string;
  companyName: string;
  gstin: string;
  businessPAN: string;
  distributorCode: string;
  postalCode: string;
  physicalAddress: PhysicalAddress;
  shippingAddress: ShippingAddress;
  distributorChannel: string;
  CSTNumber: string;
  telephone: string;
  token: string;
  cityId: string;
  districtId: string;
  cityName: string;
  createdDate: string;
  updatedDate: string;
  dlExpiry: string;
  dlNumber: string;
  grossCreditLimit: number;
  creditLimitPeriod: number;
  tags: string;
  fulfillmentLocationCode: string;
  countryId: string;
  stateId: string;
}

interface PhysicalAddress {
  address1: string;
  address2: string;
}

interface ShippingAddress {
  shippingAddress1: string;
  shippingAddress2: string;
}

export interface ShareInviteRequest {
  customerId: string;
  params: {
    includeInviteDetails?: boolean;
  };
}

export interface CreateSellerRequest {
  gstIn?: string;
  companyName: string;
  address: {
    address1: string;
    address2: string;
    city: string;
    state: string;
    pincode: string;
  };
  firstName: string;
  companyEmail: string;
  bussinessCategory: string;
  industry: string;
}

export interface SellerDetails {
  phoneNumber: string;
  gstin: string;
  tradeName: string;
  companyName: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  contactName: string;
  emailId: string;
  category: SellerDetailsBusinessCategory | undefined;
  industry: SellerDetailsIndustry | undefined;
}

export enum SellerDetailsBusinessCategory {
  BRAND_OR_MANUFACTURER = 'BRAND_OR_MANUFACTURER',
  DISTRIBUTOR_OR_WHOLESALER = 'DISTRIBUTOR_OR_WHOLESALER',
  RETAILER = 'RETAILER',
}

export enum SellerDetailsIndustry {
  AGRICULTURE = 'AGRICULTURE',
  FMCG = 'FMCG',
  CONSTRUCTION = 'CONSTRUCTION',
  PIPES = 'PIPES',
  OIL = 'OIL',
  ELECTRONICS = 'ELECTRONICS',
  SCENTS_AND_FRAGRANCES = 'SCENTS_AND_FRAGRANCES',
  OTHERS = 'OTHERS',
  DAIRY = 'DAIRY',
}

// First, add these types to your model.ts file
export interface QueryBizUserRequest {
  first?: number;
  last?: number;
  after?: string;
  before?: string;
  query: {
    environmentId: string;
    segmentId: string;
  };
  orderBy: {
    field: string;
    direction: string;
  };
}

export interface QueryBizUserResponse {
  queryBizUser: {
    totalCount: number;
    edges: Array<{
      cursor: string;
      node: {
        id: string;
        createdAt: string;
        externalId: string;
        environmentId: string;
        data: any;
      };
    }>;
    pageInfo: {
      startCursor: string;
      endCursor: string;
      hasNextPage: boolean;
      hasPreviousPage: boolean;
    };
  };
}
