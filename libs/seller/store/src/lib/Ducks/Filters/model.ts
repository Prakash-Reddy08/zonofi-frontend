export enum ListInputItemOptions {
  customers = 'customers',
  status = 'status',
  routes = 'routes',
  products = 'products',
  teamMembers = 'teamMembers',
  divisions = 'divisions',
}

export enum StringInputItemOptions {
  paymentId = 'paymentId',
  customerCode = 'customerCode',
  mobileNumber = 'mobileNumber',
}
export enum BooleanInputItemOptions {
  PendingPayment = 'Include Pending Payment',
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
  [key: string]: ArithmeticOperator;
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
  operator: string;
  value: number;
}
export interface FilterInputs {
  arithmeticOperatorInputItem: ArithmeticOperatorInputItem | object;
  booleanInputItem: BooleanInputItem | object;
  listInputItem?: ListInputItem | object;
  searchInputItem?: ListSearchInputItem;
  stringInputItem?: StringInputItem | object;
}

export interface Customers {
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
export interface FacetValues {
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
