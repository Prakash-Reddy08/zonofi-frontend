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
  locations: Location[];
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
  textColor?: string;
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
  id: string;
  inviteId: string;
  status: string;
  userId: string;
  seller: CfaSeller;
  buyer: CfaBuyer;
}

export interface CfaBuyer {
  workspaceId: null | string;
  phone: string;
  email: null | string;
  customerCode: null | string;
  name: null | string;
  userId: string | null;
}

export interface CfaSeller {
  workspaceId: string;
  name: string;
  shortName: string;
  address: null | string;
  phone: string;
  userId: string;
}

export interface AssignRequest {
  workspaceId: string;
  inviteId?: string;
  fulfillmentLocationId: string;
  isDefault: boolean;
  teamMemberId?: string;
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
