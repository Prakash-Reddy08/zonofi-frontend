export interface CfaUpdateRequest {
  fulfillmentLocationId?: string;
  fulfillmentLocationCode: string;
  supplierName: string;
  fulfillmentAddress: string;
  GSTNumber: string;
  businessPan: string;
  postalCode: string;
  workspaceId: string;
  stateId: string;
  country: string;
}

export interface CfaCustomerRequest {
  workspaceId: string;
  fullFillmentLocationId: string;
}

interface CustomerDetails {
  name?: string;
  companyName?: string;
  email: null | string;
  distributorCode?: string;
}
interface Divisions {
  id: string;
  name: string;
  isActive: boolean;
  isDefault: boolean;
  code: string;
}
export interface CfaCustomer {
  id: string;
  userType: null | string;
  senderWorkspaceId?: string;
  customerDetails: CustomerDetails;
  workspaceId: null | string;
  isActive: boolean;
  divisions: Divisions[];
  address?: null | string;
  phone: string;
  customerCode: null | string;
  userId?: string;
}

export interface CfaRequest {
  workspaceId: string;
  pageNo?: number;
  pageSize?: number;
}

export interface CfaResponse {
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  cfas: Location[];
  status: string;
  statusCode: number;
}

export interface Location {
  id: string;
  supplierName: string;
  fulfillmentLocationCode: string;
  physicalAddress: CfaAddress;
  fulfillmentAddress: string;
  GSTNumber: string;
  PAN: string;
  stateCode: string;
  postalCode: string;
  numberOfCustomers: number;
  numberOfDivisions: number;
  phone: any;
  isActive: boolean;
  divisionData: DivisionDaum[];
}
export interface DivisionDaum {
  id: string;
  name: string;
  code: string;
  workspaceId: string;
  isDefault: boolean;
  isActive: boolean;
  createdDate: string;
  updatedDate: string;
  headDivisionId: any;
}

export interface CfaAddress {}

export interface LocationDetails {
  id: string;
  fulfillmentLocationCode: string;
  physicalAddress: CfaAddress;
  supplierName: string;
  fulfillmentAddress: string;
  GSTNumber: string;
  businessPan: string;
  postalCode: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  stateId: string;
  country: string;
}

export interface State {
  id: string;
  name: string;
  stateCode: null | string;
  isoCode: null | string;
  gstStatecode: string;
  createdDate: string | null;
  updatedDate: string;
}

export interface CfaTeamMember {
  teamMemberId: string;
  teamMemberName: string;
  userId: string;
  workspaceId: string;
  phone: string;
  userType: string;
}
export interface AssignRequest {
  workspaceId: string;
  customerIds?: string[];
  cfaCode?: string;
  fulfillmentLocationId?: string;
  isDefault?: boolean;
  divisionCodes?: string[];
  teamMemberId?: string;
}
export interface RemoveRequest {
  customerId?: string;
  fulfillmentLocationId: string;
  divisionId: string;
}

export interface AssignCustomerResponse {
  id: string;
  isDefault: boolean;
  createdDate: Date;
  updatedDate: Date;
  supCode: null;
  startDate: null;
  endDate: null;
  workspaceId: string;
  inviteId: string;
  fulfillmentLocationId: string;
}

export interface Country {
  id: string;
  countryCode: string;
  name: string;
  timeZone: any;
  createdDate: string;
  updatedDate: string;
}
