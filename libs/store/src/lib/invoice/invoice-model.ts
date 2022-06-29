import { SelectedUPIApp } from '@zonofi/helpers';
import { store } from '../root/ReduxStore.store';

export interface PartyAccountBookResponse {
  customers: Customer[]
  totalRecords: number
  startRecord: number
  endRecord: number
  statusCode: number
  responseStatus: string
}


 export interface Customer {
  sellerWorkspaceId: string
  inviteId: string
  buyerWorkspaceId: string
  companyName: string
  address: string
  city: string
  phone: string
  email: string
  outStandingBalance: number
  overdueAmount: number
  lastPayment: LastPayment
  dueInvoice: DueInvoice
}
 interface LastPayment {
  id: string
  createdDate: string
  updatedDate: string
  sellerWorkspaceId: string
  buyerWorkspaceId: string
  inviteId: string
  paymentDate: string
  amountPaid: number
  allocatedAmount: number
  currencyCode: string
  status: string
  paymentType: string
  paymentMode: string
  paymentProvider?: string
  proofOfPayment: string
  approvedBy: string
  createdBy: string
  paymentRefCode: string
  instrumentNumber?: string
  instrumentDate?: string
  bankName?: string
  bankAccountNumber?: string
  bankReference?: string
  channel: string
  cardNumber: string
  cardNetwork: string
  cardType: string
  bankCode: string
  upiId?: string
  narration: string
  source: string
  teamMemberId?: string
}

interface DueInvoice {
  id: string
  createdDate: string
  updatedDate: string
  referenceInvoiceNumber: string
  supTyp: string
  invoiceDate: string
  dueDate: string
  invoiceAmount: number
  paidAmount: number
  irn: string
  customerName: string
  docType: string
  gstin: string
  docNumber: string
  status: string
  invoiceStatus: string
  workspaceId: string
  inviteId: string
  linkedWorkspacesId: string
}
export enum InvoiceStatus {
  all = 'all',
  overdue = 'overdue',
  due = 'due',
  unpaid = 'unpaid',
  paid = 'paid',
  new = 'new'
}

export enum InvoiceStatusCode {
  overdue = 'OD',
  due = 'D',
  unpaid = 'UD',
  paid = 'PD',
  new = 'N',
  partiallyPaid = 'PP'
}

export interface BusinessDetails {
  id: string;
  companyEmail?: string;
  companyName?: any;
  gstin: string;
  businessPAN?: any;
  mobile?: any;
  physicalAddress?: any;
  gstPortalUserName?: any;
  gstPortalPassword?: any;
  legalName?: any;
  workspaceId: string;
  createdDate: string;
  updatedDate: string;
  isSandBox: boolean;
  communicationHierarchy: string;
}

export interface IsoCode {
  isoCountryCode: string;
  startFY: string;
  endFY: string;
  createdDate?: any;
  updatedDate?: any;
}

export interface PaymentDetails {
  amountToPay: number;
  canPay?: boolean;
  selectedUPIOption?: SelectedUPIApp;
}

export interface workspaceDetails {
  id: string;
  spaceName: string;
  location: number[];
  address?: Address;
  userId: string;
  createdDate: string;
  updatedDate: string;
  updatedBy?: any;
  profilePic?: any;
  timeZone?: any;
  defaultCurrencyCode?: any;
  isoLanguageCode?: any;
  isoCountryCode: string;
  businessDetails: BusinessDetails;
  isoCode: IsoCode;
}
export interface Address {
  neighborhood: string;
  suburb: string;
  apartment: string;
  postcode: string;
  city: string;
  state: string;
  country: string;
}
export interface InvoiceBysellerRequest {
  sellerWorkspaceId?: string;
  buyerWorkspaceId?: string;
  pageNo?: number;
  pageSize?: number;
  sortBy?: string;
  sortDirection?: string;
  startDate?: string;
  endDate?: string;
  invoiceStatus?: string;
}

export interface Invoice {
  id: string;
  createdDate: string;
  updatedDate: string;
  referenceInvoiceNumber: string;
  supTyp: string;
  invoiceDate: string;
  dueDate: string;
  invoiceAmount: number;
  paidAmount: number;
  irn: string;
  customerName: string;
  docType: string;
  docNumber: string;
  status: string;
  workspaceId: string;
  inviteId: string;
  linkedWorkspacesId: string;
  invoiceStatus: string;
  paymentDate?: string;
}

export interface ListInvoices {
  invoices: Invoice[];
  totalInvoices: number;
  startRecord: number;
  endRecord: number;
}

export interface PartyAccountBookRequest {
  buyerWorkspaceId?: string;
  sellerWorkspaceId?: string;
}
export interface InvoiceResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  referenceInvoiceNumber: string;
  supTyp: string;
  invoiceDate: string;
  dueDate: string;
  invoiceAmount: number;
  paidAmount: number;
  irn: string;
  customerName: string;
  docType: string;
  docNumber: string;
  status: string;
  invoiceStatus: string;
  workspaceId: string;
  inviteId: string;
  linkedWorkspacesId: string;
  outStandingAmount: number;
  statusCode: number;
  responseStatus: string;
  payments?: paymentHistoryDetails[];
}

export interface paymentHistoryDetails {
  invoiceId: string;
  id: string;
  amountPaid: number;
  paymenDate: string;
  amountCleared: number;
  paymentRefCode: string;
  paymentMode: string;
  status: string;
}

export interface SellerInvoiceRequest {
  buyerWorkspaceId?: string;
  pageNo?: number;
  pageSize?: number;
  sortBy?: string;
  sortDirection?: string;
  startDate?: string;
  endDate?: string;
  invoiceStatus?: string;
}

export interface BuyerPartyBookAccountRequest {
  buyerWorkspaceId: string;
}

export interface BuyerPartyBookAccountResponse {
  outStandingBalance: number;
  overDueAmount?: number;
  statusCode: number;
  responseStatus: string;
}

export interface SellerInvoiceResponse {
  invoices: SellerInvoice[];
  totalInvoices: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}

export interface SellerInvoice {
  outstandingAmount: string;
  oldestInvoiceDate: string;
  latestInvoiceDate: string;
  oldestDueDate: string;
  latestDueDate: string;
  sellerWorksapce: SellerWorksapce;
  inviteId: string;
}

export interface SellerWorksapce {
  id: string;
  spaceName: string;
}

export interface AggregatedInvoiceDetailsResponse {
  paid: number;
  unpaid: number;
  overdue: number;
  total: number;
  invoiceCount: number;
  customerCount: number;
  statusCode: number;
  responseStatus: string;
}

export interface AggregatedInvoiceDetailsRequestParams {
  workspaceId: string;
  teamMemberId: string;
  customerGroupId?: string;
  startDate: string;
  endDate: string;
}

export interface CustomerRoutesResponse {
  customerGroupName: string;
  customerGroupId: string;
}

export interface CustomerRoutesParams {
  workspaceId: string;
  inviteId: string;
}

export interface CustomerGroupParams {
  sellerWorkspaceId: string;
  teamMemberId: string;
  customerGroupId: string;
  includeLastPayment: boolean;
  includeDueInvoice: boolean;
}

export interface CustomerGroupResponse {
  customers?: CustomersEntity[] | null;
  totalRecords: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}
export interface CustomersEntity {
  sellerWorkspaceId: string;
  inviteId: string;
  companyName: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  outStandingBalance: number;
  overdueAmount: number;
  lastPayment?: LastPayment | null;
  dueInvoice?: DueInvoice | null;
}
export interface LastPayment {
  id: string;
  createdDate: string;
  updatedDate: string;
  sellerWorkspaceId: string;
  buyerWorkspaceId: string;
  inviteId: string;
  paymentDate: string;
  amountPaid: number;
  allocatedAmount: number;
  currencyCode: string;
  status: string;
  paymentType: string;
  paymentMode: string;
  paymentProvider?: string | null;
  proofOfPayment?: null;
  approvedBy?: null;
  createdBy: string;
  paymentRefCode: string;
  instrumentNumber?: string | null;
  instrumentDate?: string | null;
  bankName?: string | null;
  bankAccountNumber?: string | null;
  bankReference?: string | null;
  channel?: null;
  cardNumber?: null;
  cardNetwork?: null;
  cardType?: null;
  bankCode?: null;
  upiId?: string | null;
  narration?: null;
  source: string;
  teamMemberId?: string | null;
}
export interface DueInvoice {
  id: string;
  createdDate: string;
  updatedDate: string;
  referenceInvoiceNumber: string;
  supTyp: string;
  invoiceDate: string;
  dueDate: string;
  invoiceAmount: number;
  paidAmount: number;
  irn: string;
  customerName: string;
  docType: string;
  gstin?: null;
  docNumber: string;
  status: string;
  invoiceStatus: string;
  workspaceId: string;
  inviteId: string;
  linkedWorkspacesId: string;
}

export interface UnpaidInvoiceItem {
  docNumber: string;
  invoiceAmount: number;
}

export type InvoiceRootState = ReturnType<typeof store.getState>;
