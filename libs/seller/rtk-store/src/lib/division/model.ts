export interface DivisionResponse {
  divisions: Division[];
  status: string;
  statusCode: number;
  startRecord?: number;
  endRecord?: number;
  totalRecords?: number;
}

export interface Division {
  isActive?: boolean;
  id: string;
  name: string;
  code: string;
  workspaceId?: string;
  isDefault?: boolean;
  createdDate?: string | null;
  updatedDate?: string | null;
  headDivisionId?: any;
  stateId?: any;
  division?: DivisionDetail;
  numberOfCustomer?: number;
  state?: DivisionState;
  headDivision?: HeadDivisionItem;
}

export interface DivisionDetail {
  id: string;
  createdDate: string;
  updatedDate: string;
  name: string;
  code: string;
  workspaceId: string;
  isDefault: boolean;
  isActive: boolean;
  headDivisionId: string;
  stateId: any;
}

interface HeadDivisionItem {
  code: string;
  createdDate: Date | null;
  id: string;
  isActive: boolean;
  isDefault: boolean;
  name: string;
  updatedDate: string; // Assuming this is a date string
  workspaceId: string;
}
export interface DivisionState {
  id: string;
  name: string;
  stateCode: null | string;
  isoCode: null | string;
  gstStatecode: string;
  createdDate?: string | null;
  updatedDate?: string;
}

export interface CreateDivision {
  name: string;
  companyCode: string;
  code: string;
  stateCode?: string;
  headDivisionCode: string;

  id?: string;
}

export interface DivisionCustomer {
  id: string;
  inviteId: string;
  status: string;
  userId: null | string;
  seller: Seller;
  buyer: Buyer;
}

interface Buyer {
  workspaceId: null | string;
  name: string;
  address?: null;
  phone: string;
  email: null | string;
  customerCode: string;
  userId?: string;
}

interface Seller {
  workspaceId: string;
  name: string;
  shortName: string;
  address: null;
  phone: string;
  userId: string;
}

export interface DivisionTeamMember {
  teamMemberId: string;
  teamMemberName: string;
  userId: string;
  workspaceId: string;
  phone: string;
  userType: string;
  message: string;
}

export interface AssignDivisionRequest {
  inviteId?: string;
  teamMemberId?: string;
  divisionIds: string[];
  workspaceId: string;
}

export interface DivisionTeamMemberResponse {
  id: string;
  divisionId: string;
  teamMemberId: string;
}

export interface DivisionCustomerResponse {
  id: string;
  divisionId: string;
  inviteId: string;
}

export interface HeadDivision {
  id: string;
  createdDate: string | null;
  updatedDate: string | null;
  name: string;
  code: string;
  workspaceId: string;
  isDefault: boolean | null;
  isActive: boolean;
}

export interface DivisionFormDetails {
  id?: string;
  name: string;
  code: string;
  headDivision: {
    label: string;
    value: string;
  };
}
export interface HeadDivisionFormDetails {
  id?: string;
  name: string;
  code: string;
}

export interface CreateHeadDivision {
  name: string;
  companyCode: string;
  code: string;
  id?: string;
}

export type LoaderStateKeys =
  | 'firmLoader'
  | 'licenseLoader'
  | 'saveLoader'
  | 'removeLoader'
  | 'physicalLoader'
  | 'shippingLoader';

export type LoaderStates = Partial<Record<LoaderStateKeys, boolean>>;
export interface ISelectedCfaWithDivisions {
  id: string;
  supplierName: string;
  fulfillmentLocationCode: string;
  division: {
    id: string;
    name: string;
    code: string;
  }[];
}
