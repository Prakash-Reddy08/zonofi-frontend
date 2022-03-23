import { store } from "../root/ReduxStore.store";

export interface PartyAccountBookResponse {
  outStandingBalance: number;
  buyerWorkspaceId: string;
  sellerWorkspaceId: string;
  overDueAmount: number;
  statusCode: number;
  responseStatus: string;
}

export enum InvoiceStatus {
  all = 'all',
  overdue = 'overdue',
  due = 'due',
  unpaid = 'unpaid',
  paid = 'paid',
  new = 'new',
}

export enum InvoiceStatusCode {
  overdue = 'OD',
  due = 'D',
  unpaid = 'UD',
  paid = 'PD',
  new = 'N',
}

export interface BusinessDetails {
  id: string;
  companyName?: any;
  gstin: string;
  businessPAN?: any;
  mobile?: any;
  physicalAddress?: any;
  gstPortalUserName?: any;
  gstPortalPassword?: any;
  legalName?: any;
  workspaceId: string;
  createdDate: Date;
  updatedDate: Date;
  isSandBox: boolean;
  communicationHierarchy: string;
}

export interface IsoCode {
  isoCountryCode: string;
  startFY: Date;
  endFY: Date;
  createdDate?: any;
  updatedDate?: any;
}

export interface PaymentDetails{
  amountToPay : number,
  canPay?:boolean
}

export interface workspaceDetails {
  id: string;
  spaceName: string;
  location: number[];
  address?: Address;
  userId: string;
  createdDate: Date;
  updatedDate: Date;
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
  createdDate: Date;
  updatedDate: Date;
  referenceInvoiceNumber: string;
  supTyp: string;
  invoiceDate: Date;
  dueDate: Date;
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
  createdDate: Date;
  updatedDate: Date;
  referenceInvoiceNumber: string;
  supTyp: string;
  invoiceDate: Date;
  dueDate: Date;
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
}

export interface SellerInvoiceRequest {
  buyerWorkspaceId?: string;
  pageNo?: number;
  pageSize?: number;
  sortBy?: string;
  sortDirection?: string;
  startDate?: Date;
  endDate?: Date;
  invoiceStatus?: string;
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
  oldestInvoiceDate: Date;
  latestInvoiceDate: Date;
  oldestDueDate: Date;
  latestDueDate: Date;
  sellerWorksapce: SellerWorksapce;
}

export interface SellerWorksapce {
  id: string;
  spaceName: string;
}
export type InvoiceRootState = ReturnType<typeof store.getState>;
