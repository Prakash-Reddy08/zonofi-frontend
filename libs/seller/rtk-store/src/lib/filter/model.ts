export enum ListInputItemOptions {
  customers = 'customers',
  status = 'status',
  routes = 'routes',
  products = 'products',
  teamMembers = 'teamMembers',
  schemeActiveStatus = 'Status',
  schemeType = 'Scheme Type',
  divisions = 'Divisions',
  activeStatus = 'Active Status',
  cfaStatus = 'cfaStatus',
  states = 'states',
  groups = 'routes',
  customerStatus = 'Status',
  onboardingStatus = 'Onboarding Status',
}

export enum StringInputItemOptions {
  paymentId = 'paymentId',
  customerCode = 'Customer Code',
  mobileNumber = 'Mobile Number',
  skuCode = 'skuCode',
}

export enum BooleanInputItemOptions {
  PendingPayment = 'Include Pending Payment',
}

export enum ArithmeticOperatorInputOptions {
  outstandingPayment = 'outstandingPayment',
  pendingPayment = 'pendingPayment',
  paidAmount = 'paidAmount',
  receivedAmount = 'receivedAmount',
}

export type ListInputItem = {
  [key in ListInputItemOptions]: InputItem[];
};
export interface ListSearchInputItem {
  listInputItem: ListInputItem | object;
  searchTerm: string;
}

export type StringInputItem = {
  [key in StringInputItemOptions]: string;
};
export type ArithmeticOperatorInputItem = {
  [key in ArithmeticOperatorInputOptions]: ArithmeticOperator;
};

export type BooleanInputItem = {
  [key: string]: boolean;
};
export interface InputItem {
  id: string | number;
  value: string;
  selected: boolean;
  icon?: string;
  parentId?: string | number;
}
export interface ArithmeticOperator {
  operator: Operator;
  value: number;
}

export enum Operator {
  less_than = 'lt',
  equal_to = 'eq',
  greater_than = 'gt',
}
export interface FilterInputs {
  arithmeticOperatorInputItem: ArithmeticOperatorInputItem | object;
  booleanInputItem: BooleanInputItem | object;
  listInputItem?: ListInputItem | object;
  searchInputItem?: ListSearchInputItem;
  stringInputItem?: StringInputItem | object;
}

export interface FilterCustomers {
  companyName: string;
  id: string;
}
export interface Routes {
  customerGroupName: string;
  customerGroupId: string;
}

export interface ProductsFacets {
  id: number;
  name: string;
  facetCode: string;
  createdAt: string;
  updatedAt: string;
  values: FacetValues[];
}
interface FacetValues {
  id: number;
  facetValue: string;
  facetValueCode: string;
  createdAt: string;
  updatedAt: string;
  parentId?: number;
}

export interface ProductsDivisions {
  id: string;
  name: string;
  code: string;
  workspaceId: string;
  isDefault: boolean;
  createdDate: string;
  updatedDate: string;
}

export interface TeamMember {
  mobile: string;
  name: string;
  userId: string;
  userRole: string;
  id: string;
  inviteStatus: string;
  cityName?: any;
  profilePic?: any;
  address?: any;
  email?: any;
  inviteType: string;
  customerGroups?: CustomerGroup[];
  createdDate: Date;
  updatedDate: Date;
  senderWorkspace?: any;
}

interface CustomerGroup {
  customerGroupId: string;
  customerGroupName: string;
}

export interface FilterState {
  id: string;
  name: string;
  stateCode: null | string;
  isoCode: null | string;
  gstStatecode: string;
  createdDate?: string | null;
  updatedDate?: string;
}
