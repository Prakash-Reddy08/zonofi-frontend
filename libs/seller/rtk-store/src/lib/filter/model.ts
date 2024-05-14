export enum ListInputItemOptions {
  customers = 'Customers',
  categories = 'Categories',
  status = 'status',
  routes = 'Routes',
  products = 'products',
  teamMembers = 'teamMembers',
  schemeActiveStatus = 'status ',
  schemeType = 'Scheme Type',
  divisions = 'Divisions',
  headDivision = 'Head Divisions',
  cities = 'Cities',
  distributors = 'Distributors',
  outstandingTransactionType = 'OutstandingTransactionType',
  multiMapping = 'Multi Mapping',
  modifiedQty = 'Modified Quantity',
  teamMemberType = 'Type',
  importSource = 'Order Import Source',
  poImportSource = 'Order Imported From',
  view = 'View',
  alphabets = 'By Alphabets',
  poOrderStatus = 'Order Status  ',
  paymentStatus = 'Payment Status',
  orderNumber = 'Order Number',
  cfaPrincipalCustomers = 'Customers  ',
  //  Bulk Import
  bulkImportTaskStatus = 'Task Status',
  bulkImportEntityType = 'Task Type',
  activeStatus = 'Status ',
  cfaStatus = 'CFA_Status',
  states = 'States',
  groups = 'Groups',
  customerStatus = 'Status',
  onboardingStatus = 'Onboarding Status',
  collections = 'Category',
  cfaInventory = 'CFA Inventory',
  stockLevel = 'Stock Level',
  cfa = 'CFAs',
  orderStatus = 'Order Status',
  invoice = 'Invoice',
  scheme = 'Scheme',
  cfaCustomers = 'Customers ',
  returnStatus = 'Order Status ',
  returnType = 'Order Type',
  importSources = 'Import Sources',
  batchNumbers = 'Batch Numbers',
  batchCategory = 'Return Category',
  returnLineStatus = 'Return Line Status',
  ledgerTransactionType = 'Transaction Type',
  invoiceStatus = 'Invoice Status',
  categories = 'Categories',
}

export enum StringInputItemOptions {
  paymentId = 'paymentId',
  skuCode = 'SKU Code',
  customerCode = 'Customer Code',
  mobileNumber = 'Mobile Number',
  composition = 'Composition',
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

export enum Operator {
  less_than = 'lt',
  equal_to = 'eq',
  greater_than = 'gt',
}
export interface FilterInputs {
  arithmeticOperatorInputItem?: ArithmeticOperatorInputItem;
  booleanInputItem?: BooleanInputItem;
  listInputItem?: ListInputItem;
  searchInputItem?: ListSearchInputItem;
  stringInputItem?: StringInputItem;
  calendarInputItem?: CalendarInputItem;
  sortField: SortField;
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

export type CalendarInputItem = {
  [key: string]: string;
};

export interface InputItem {
  id: string | number;
  value: string;
  selected: boolean;
  icon?: string;
  parentId?: string | number;
  eitherOr?: boolean;
}
export interface ArithmeticOperator {
  operator: Operator;
  value: number;
}

export enum SortDirection {
  ASCENDING = 'ASC',
  DESCENDING = 'DESC',
}

export interface SortField {
  field: string;
  direction: SortDirection;
}

export enum RecentSearchTypes {
  PRODUCTS = 'products',
  SCHEMES = 'schemes',
  ORDERS = 'orders',
  TRACKPOS = 'trackPos',
  CART = 'cart',
  RETURNS = 'returns',
  LEDGER = 'ledger',
  Invoice = 'invoice',
  CUTOMERS = 'customers',
}

export interface SortField {
  field: string;
  direction: SortDirection;
}

export interface Cfas {
  id: string;
  createdDate: string;
  updatedDate: string;
  isDefault: boolean;
  supCode: any;
  isActive: boolean;
  startDate: any;
  endDate: any;
  workspaceId: string;
  teamMemberId: string;
  supplierName: string;
  fulfillmentLocationId: string;
}

export interface Division_ {
  name: string;
  headDivisionId: string;
  id: string;
  createdDate: any;
  updatedDate: any;
  code: string;
  stateId: null | any;
  isDefault: boolean;
  isActive: boolean;
}

export interface AssignedCustomer {
  customerCode: string;
  id: string;
  name: string;
  phone: string;
  state: string;
  teamMemberId: string;
}
