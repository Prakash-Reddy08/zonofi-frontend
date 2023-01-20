export enum ListInputItemOptions {
  customers = 'customers',
  status = 'status',
  routes = 'routes',
  teamMembers = 'teamMembers',
  ingredients = 'ingredients',
  molecule = 'molecule',
}

enum StringInputItemOptions {
  paymentId = 'paymentId',
  customerCode = 'customerCode',
  mobileNumber = 'mobileNumber',
  sku = 'sku',
  mdmCode = 'mdmCode',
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
  id: string;
  value: string;
  selected: boolean;
  icon?: string;
}
export interface ArithmeticOperator {
  operator: string;
  value: number;
}
export interface FilterInputs {
  arithmeticOperatorInputItem: ArithmeticOperatorInputItem;
  booleanInputItem: BooleanInputItem;
  listInputItem?: ListInputItem | object;
  searchInputItem?: ListSearchInputItem;
  stringInputItem?: StringInputItem | null;
}

export interface Customers {
  companyName: string;
  id: string;
}
export interface Routes {
  customerGroupName: string;
  customerGroupId: string;
}
