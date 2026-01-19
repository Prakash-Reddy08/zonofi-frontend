export interface CfaUpdateRequest {
  fulfillmentLocationId?: string;
  fulfillmentLocationCode: string;
  supplierName: string;
  fulfillmentAddress: string;
  GSTNumber?: string;
  businessPan?: string;
  postalCode: string;
  stateCode?: string;
  stateId?: string;
  isDefault?: boolean;
  workspaceId: string;
  country: string;
  cityId?: string;
  phone?: string;
  state?: State;
  city?: City;
  cityName?: string;
  isActive?: boolean;
  numberOfCustomers?: number;
  numberOfDivisions?: number;
  email?: string;
  id?: string;
  physicalAddress?: {
    address1?: string;
    address2?: string;
    address3?: string;
  };
  priceListCode?: string;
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
  searchKey?: string;
  sortDirection?: string;
  eitherOr?: boolean;
  sortBy?: string;
  isActive?: boolean;
  stateId?: string[];
  pinCodes?: string[];
  isNoCache?: boolean;
  includeDivisionData?: boolean;
  disablePagination?: boolean;
}

export interface CfaResponse {
  totalCount: number;
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  cfas: Location[];
  status: string;
  statusCode: number;
}

export interface Location {
  supplierName: string;
  fulfillmentLocationCode: string;
  divisions?: DivisionDaum[];
  name?: string;
  id: string;
  fulfillmentAddress: string;
  physicalAddress?: { address1: string };

  GSTNumber?: string;
  PAN?: string;
  state?: string;
  stateName?: string;
  stateCode?: string;
  postalCode: string;
  isDefault?: boolean;
  numberOfCustomers?: number;
  numberOfDivisions?: number;
  phone?: any;
  email?: any;
  isActive?: boolean;
  divisionData?: DivisionDaum[];
  city?: string;
  cityName?: string;
  minOrderQty?: number;
  cfaAddress?: string;
}
export interface DivisionDaum {
  id: string;
  name: string;
  code: string;
  workspaceId?: string;
  isDefault?: boolean;
  isActive: boolean;
  createdDate?: string;
  updatedDate?: string;
  isAssignedToCustomer?: boolean;
  headDivisionId?: any;
}

export interface LocationDetails {
  id: string;
  fulfillmentLocationCode: string;
  physicalAddress: { address1: string };
  supplierName: string;
  fulfillmentAddress: string;
  GSTNumber: string;
  businessPan: string;
  postalCode: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  stateId: string;
  cityId: string;
  country: string;
  phone: string;
  state: State;
  city: City;
  isActive?: boolean;
  numberOfCustomers?: number;
  numberOfDivisions?: number;
  email: string;
  cityName?: string;
  priceLists?: CFAPriceList[];
}

export interface CFAPriceList {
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
export interface State {
  id?: string;
  name: string;
  stateCode: null | string;
  isoCode?: null | string;
  gstStatecode: string;
  createdDate?: string | null;
  updatedDate?: string;
}

export interface City {
  id: string;
  cityCode: string;
  name: string;
  isoCode: any;
  createdDate?: any;
  updatedDate?: any;
  workspaceId?: string;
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

export interface CfaCustomerData {
  id: string;
  customerName: string;
  customerCode: string;
  mobile: string;
  divisions?: CfaDivision[];
}

export interface CfaDivision {
  id: string;
  name: string;
}

export interface UpdateProps {
  id: string;
  cfaCode: string;
}

export interface LedgerFormDetails {
  customerCode: string;
  customerFirmName: string;
  transactionType: string;
  docNumber: string;
  transactionAmount?: number;
  narration: string;
  transactionRefCode: string;
  invoiceRefNumber: string;
  clearingDocNumber: string;
  clearingDate: string;
  chequeRefNumber: string;
  amountCleared: string;
  dueDate: string;
  rpOrderNumber: string;
}

export interface CfaFormDetails {
  id?: string;
  name: string;
  code: string;
  phone: string;
  email: string;
  address: string;
  pin: string;
  city: string;
  state: {
    label: string;
    value: string;
  };
  country: string;
  divisions: string;
  customers: string;
  gstNumber: string;
  businessPan: string;
  physicalAddress?: string;
  priceList?: { code: string; name: string };
}

export interface MakeCFADefaultResponse {}
export interface MakeCFADefaultRequest {
  workspaceId: string;
  fulfillmentLocationCode: string;
  supplierName: string;
  isActive: boolean;
  isDefault: boolean;
  stateId: string;
  cityId: string;
  email: string;
  fulfillmentAddress: string;
  GSTNumber: string;
  businessPan: string;
  postalCode: string;
  country: string;
  phone: string;
}
