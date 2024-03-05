import { WorkspaceRoleEntry } from "../auth";

export enum ListInputItemOptions {
  customers = 'Customers',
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
  multiMapping = 'Multi Mapping',
  modifiedQty = 'Modified Quantity',
  teamMemberType = 'Type',
  importSource = 'Order Import Source',
  poImportSource = 'Order Imported From',
  view = 'View',
  alphabets = 'By Alphabets',
  poOrderStatus = 'Order Status  ', 
  orderNumber = 'Order Number',
  cfaPrincipalCustomers = 'Customers  ',
  //  Bulk Import
  bulkImportTaskStatus = 'Task Status',
  bulkImportEntityType = 'Task Type'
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
  calendarInputItem?: StringInputItem | object;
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
export enum UserType {
  CFA = 'CFA',
  SALES = 'Sales',
  MEMBER = 'Member',
}

export interface MemberRole {
  id: string;
  createdDate: string;
  updatedDate: string;
  title: string;
  slug: string;
  isActive: boolean;
  description: null;
  code: string;
}

export interface TeamMemberRole {
  id: string;
  createdDate: string;
  updatedDate: string;
  title: string;
  slug: string;
  isActive: boolean;
  description: string;
  parentRoleId: any;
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
enum InviteStatus {
  ACCEPT = 'A',
  PENDING = 'P',
  NOT_INVITED = 'N',
}

export interface customerFilterRequest {
  workspaceId: string;
  dispatchFilter?: boolean;
  eitherOr?: boolean;
}

export interface TeamMember {
  endDate?: string;
  startDate?: string;
  workspaceRole?: any;
  workspaceRoles?: WorkspaceRoleEntry[];
  workspace?: any;
  firstName: string;
  lastName: string;
  userType: UserType;
  mobile: string;
  name: string;
  userId: string;
  userRole: string;
  id: string;
  inviteStatus: InviteStatus;
  cityName?: any;
  profilePic?: any;
  address?: any;
  email?: any;
  inviteType: string;
  customerGroups?: CustomerGroup[];
  createdDate: Date;
  updatedDate: Date;
  employeeCode: string;
  isActive: boolean;
  senderWorkspace?: {
    id: string;
    spaceName: string;
    userName: string;
    profilePic: null | string;
    companyName: string;
  };
  teamMemberRole: TeamMemberRole[];
  role: 'MEMBER' | 'ADMIN' | null;
  cfas: Cfas[];
  divisions: Division_[];
  assignedCustomers?: string;
  teamCustomers?: AssignedCustomer[];
}

export interface AssignedCustomer {
  customerCode: string;
  id: string;
  name: string;
  phone: string;
  state: string;
  teamMemberId: string;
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

export interface Collection {
  items: TranslationItem[];
  totalItems: number;
}

export interface TranslationItem {
  createdAt: string;
  updatedAt: string;
  isRoot: boolean;
  position: number;
  isPrivate: boolean;
  filters: Filter[];
  inheritFilters?: boolean;
  id: number;
  channels: ChannelData[];
  translations: TranslationData[];
  featuredAsset?: FeaturedAsset;
  parent?: Parent;
  languageCode?: string;
  name?: string;
  slug?: string;
  description?: string;
}

export interface Filter {
  code: string;
  args: Arg[];
}

export interface Arg {
  name: string;
  value: string;
}

export interface ChannelData {
  token: string;
  createdAt: string;
  updatedAt: string;
  code: string;
  defaultLanguageCode: string;
  currencyCode: string;
  pricesIncludeTax: boolean;
  applyTax: boolean;
  id: number;
  customFields: CustomFieldsData;
}

export interface CustomFieldsData {
  workspaceName: string;
}

export interface TranslationData {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  slug: string;
  description: string;
  id: number;
}

export interface FeaturedAsset {
  createdAt: string;
  updatedAt: string;
  name: string;
  type: string;
  mimeType: string;
  width: number;
  height: number;
  fileSize: number;
  source: string;
  preview: string;
  focalPoint: any;
  id: number;
}

export interface Parent {
  createdAt: string;
  updatedAt: string;
  isRoot: boolean;
  position: number;
  isPrivate: boolean;
  filters: any[];
  inheritFilters: any;
  id: number;
  translations: TranslationsData[];
  languageCode: string;
  name: string;
  slug: string;
  description: string;
}

export interface TranslationsData {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  slug: string;
  description: string;
  id: number;
}

export interface TranslationsResponseData {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  slug: string;
  description: string;
  id: number;
  parentId: number;
}

export interface TeamMembersRequest {
  workspaceId: string;
  includePendingInvites: boolean;
  includeInactive: boolean;
  includeTeamCustomersMapping?: boolean;
}

export interface OrderFilterRequest {
  workspaceId: string;
  customerId: string;
  pageNo?: number;
  pageSize?: number;
  sortBy?: string;
  sortDirection?: string;
  includeSummary?: boolean;
  includeInvoice?: boolean;
  includeCustomer?: boolean;
  includeStatus?: boolean;
  includeCFA?: boolean;
  includeTeamCustomersMapping?: boolean;
  includeDivision?: boolean;
  searchKeyword?: string;
  startDate: string;
  endDate: string;
  filterModel?: {
    divisionIds?: string[];
    headDivisionIds?: string[];
    cfaIds?: string[];
    status?: string[];
    customerIds?: string[];
    importSource?: string;
  };
  skip?: number;
}

export interface OrderFilterResponse {
  status: {
    status: string;
  }[];
  divisions: {
    divisionId: string;
    divisionName: string;
  }[];
  fulfillments: {
    cfaIds: string;
    cfaName: string;
  }[];
  headDivisions: {
    headDivisionId: string;
    headDivisionName: string;
  };
  customers: {
    customerId: string;
    customerName: string;
  }[];
}
