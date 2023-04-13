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

export interface CfaCustomer {
  workspaceId: null | string;
  name?: string;
  address?: null | string;
  phone: string;
  email: null | string;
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
  inviteId?: string;
  fulfillmentLocationId: string;
  divisionId: string;
  // isDefault: boolean;
  // teamMemberId?: string;
}
export interface RemoveRequest {
  workspaceId: string;
  inviteId?: string;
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
