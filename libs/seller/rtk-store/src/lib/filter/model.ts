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
  activeStatus = 'Status ',
  cfaStatus = 'CFA_Status',
  states = 'States',
  cities = 'Cities',
  groups = 'Groups',
  customerStatus = 'Status',
  onboardingStatus = 'Onboarding Status',
  collections = 'Collections',
  cfaInventory = 'CFA Inventory',
  stockLevel = 'Stock Level',
  cfa = 'CFAs',
  distributors = 'Distributors',
  orderStatus = 'Order Status',
  invoice = 'Invoice',
  invoiceStatus = 'Invoice Status',
  scheme = 'Scheme',
  cfaCustomers = 'Customers ',
  importSources = 'Import Sources',
  returnStatus = 'Order Status ',
  batchNumbers = 'Batch Numbers',
  batchCategory = 'Return Category',
  returnType = 'Return Type',
  returnLineStatus = 'Return Line Status',
  ledgerTransactionType = 'Transaction Type',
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
  listInputItem: ListInputItem;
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
