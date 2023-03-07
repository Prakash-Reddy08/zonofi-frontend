import { Invoice } from '../invoice';

export interface CreatePaymentResponse {
  paymentLink: string;
  orderToken: string;
  paymentRequestId: string;
  currencyCode: string;
  statusCode: number;
  responseStatus: string;
  qrImage?: string;
}

export interface CreatePaymentRequest {
  sellerWorkspaceId?: string;
  buyerWorkspaceId?: string;
  inviteId?: string;
  amountPaid: number;
  currencyCode: string;
  paymentProvider?: string;
  generateQr?: boolean;
  env?: string;
  virtualVpaId?: string;
  docNumberToClear?: string[];
  paymentDate?: string;
  teamMemberId?: string;
}

export interface GetPaymentResponse {
  id: string;
  createdDate: Date;
  updatedDate: string;
  transactionDate?: any;
  amountPaid: number;
  status: string;
  currencyCode: string;
  paymentProvider: string;
  paymentMode: string;
  paymentLink?: any;
  gatewayCode: string;
  gatewayRefCode: string;
  requestPayload: RequestPayload;
  responsePayload: ResponsePayload;
  paymentResponse: PaymentResponse;
  responseCode: string;
  paymentResponseMsg: string;
  paymentTransaction: PaymentTransaction;
  statusCode: number;
  responseStatus: string;
}
export interface Order1 {
  order_id: string;
  order_tags?: any;
  order_amount: number;
  order_currency: string;
}
export interface Netbanking {
  channel?: any;
  netbanking_bank_code: string;
  netbanking_bank_name: string;
}

export interface PaymentMethod {
  netbanking: Netbanking;
  card: Card;
  upi: Upi;
  wallet: wallet;
}
export interface wallet {
  wallet_name: string;
}
export interface Upi {
  upi_id: string;
  channel?: any;
}
export interface Card {
  channel?: any;
  card_type: string;
  card_number: string;
  card_country: string;
  card_network: string;
  card_bank_name: string;
}

export interface Payment {
  auth_id?: any;
  payment_time: Date;
  cf_payment_id: number;
  payment_group: string;
  bank_reference: string;
  payment_amount: number;
  payment_method: PaymentMethod;
  payment_status: string;
  payment_message: string;
  payment_currency: string;
}

export interface CustomerDetails3 {
  customer_id: string;
  customer_name?: any;
  customer_email: string;
  customer_phone: string;
}
export interface Data {
  order: Order1;
  payment: Payment;
  customer_details: CustomerDetails3;
}
export interface PaymentResponse {
  data: Data;
  type: string;
  event_time: Date;
  remitterVpa?: string;
}
export interface PaymentTransaction {
  id: string;
  createdDate: Date;
  updatedDate: Date;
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
  paymentProvider?: any;
  proofOfPayment?: any;
  approvedBy?: any;
  createdBy: string;
  paymentRefCode: string;
  instrumentNumber?: any;
  instrumentDate?: any;
  bankName: string;
  bankAccountNumber?: any;
  bankReference: string;
  channel?: any;
  cardNumber?: any;
  cardNetwork?: any;
  cardType?: any;
  bankCode: string;
  upiId?: any;
  narration?: any;
  source: string;
  teamMemberId?: any;
}
export interface RequestPayload {
  orderId: string;
  orderAmount: number;
  orderCurrency: string;
}

export interface InviteIds {
  inviteId?: string;
  profilePic?: string;
  companyName?: string;
}
interface RemindersFrequency {
  weekDay?: string;
  monthDay?: number;
  scheduleType?: string;
}

export interface ReminderPayload {
  isSMS?: boolean;
  isEmail?: boolean;
  isWhatsapp?: boolean;
  scheduledTime?: string;
  triggerAmount?: number;
  inviteIds?: InviteIds[];
  reminderFrequency?: RemindersFrequency[];
}

export interface ResponsePayload {
  status: string;
  cftoken: string;
  message: string;
}
export interface PaymentLinkResponse {
  id: string;
  inviteId: string;
  sellerWorkspaceId: string;
  linkURL: string;
  statusCode: number;
  responseStatus: string;
}

export interface PaymentsRequest {
  status?: string;
  endDate?: string;
  startDate?: string;
  pageNo?: number;
  pageSize?: number;
  sellerWorkspaceId: string;
  includeSettlement?: boolean;
  inviteIds?: string;
}
export interface PaymentsResponse {
  payments: PaymentList[];
  total: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}

export interface PaymentList {
  id: string;
  paymentRequestId?: string;
  customerName: string;
  customerCode: string;
  paymentDate: string;
  paymentRefCode: string;
  amountPaid: number;
  paymentType: string;
  paymentMode: string;
  upiId: any;
  inviteId: string;
  sellerWorkspaceId: string;
  buyerWorkspaceId?: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  currencyCode: string;
  instrumentNumber?: string;
  instrumentDate?: string;
  bankName?: string;
  bankAccountNumber?: string;
  narration?: string;
  teamMemberId?: string;
  teamMemberName: string;
  source: string;
  invoices: PaymentInvoices[];
}

export interface OfflinePaymentDetails {
  id: string;
  createdDate: string;
  updatedDate: string;
  sellerWorkspaceId: string;
  buyerWorkspaceId: any;
  inviteId: string;
  paymentDate: string;
  amountPaid: number;
  allocatedAmount: number;
  currencyCode: string;
  status: string;
  subStatus: any;
  paymentType: string;
  paymentMode: string;
  paymentProvider: any;
  proofOfPayment: any;
  approvedBy: any;
  createdBy: string;
  paymentRefCode: string;
  instrumentNumber: string;
  instrumentDate: any;
  bankName: string;
  bankAccountNumber: any;
  bankReference: any;
  channel: any;
  cardNumber: any;
  cardNetwork: any;
  cardType: any;
  bankCode: any;
  upiId: any;
  narration: string;
  source: string;
  teamMemberId: string;
  paymentInvoiceMap: PaymentInvoiceMap[];
  paymentSettleMent: any;
  statusCode: number;
  responseStatus: string;
}

export interface PaymentInvoiceMap {
  id: string;
  createdDate: string;
  updatedDate: string;
  amountCleared: number;
  invoiceId: string;
  paymentTransactionId: string;
  invoice: InvoiceMap;
}

export interface InvoiceMap {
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
  gstin: any;
  docNumber: string;
  status: string;
  invoiceStatus: string;
  narration: any;
  workspaceId: string;
  inviteId: string;
  linkedWorkspacesId: string;
}

export interface PaymentInvoices {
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
  gstin: any;
  docNumber: string;
  status: string;
  invoiceStatus: string;
  narration: any;
  workspaceId: string;
  inviteId: string;
  linkedWorkspacesId: string;
  amountCleared: number;
}

export interface RecordPaymentRequest {
  sellerWorkspaceId: string;
  inviteId: string;
  amountPaid: number;
  currencyCode: string;
  automatedInvoiceClearance: boolean;
  // invoice: Invoices[];
  paymentMode: string;
  paymentRefCode?: string;
  paymentDate: string;
  instrumentNumber?: string;
  instrumentDate?: string;
  bankName?: string;
  bankAccountNumber?: string;
  bankReference?: string;
  narration?: string;
  source?: string;
  teamMemberId?: string;
}
export interface RecordPaymentResponse {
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
  paymentProvider: string;
  proofOfPayment: string;
  approvedBy: string;
  createdBy: string;
  paymentRefCode: string;
  instrumentNumber: string;
  instrumentDate: string;
  bankName: string;
  bankAccountNumber: string;
  bankReference: string;
  channel: string;
  cardNumber: string;
  cardNetwork: string;
  cardType: string;
  bankCode: string;
  upiId: string;
  narration: string;
  source: string;
  teamMemberId: string;
  invoices: Invoice[];
  statusCode: number;
  responseStatus: string;
}

export enum PaymentMode {
  OFFLINE = 'offline',
  ONLINE = 'online',
}
export interface PaymentDetailsResponse {
  successfulPaymentAmount: number;
  pendingPaymentAmount: number;
  failedPaymentAmount: number;
  statusCode: number;
  responseStatus: string;
}

export interface PaymentDetailsRequest {
  endDate?: string;
  startDate?: string;
  pageNo?: number;
  pageSize?: number;
  sellerWorkspaceId: string;
  includeSettlement: boolean;
  inviteIds?: string;
}

export interface PaymentIdRequest {
  paymentId: string;
  includeSettlement: boolean;
}

export interface PaymentSummaryDetailsRequest {
  sellerWorkspaceId: string;
  startDate?: string;
  endDate?: string;
  teamMemberId?: string;
}
export interface PaymentSummaryDetailsResponse {
  payments: PaymentSummaryDetailsList[];
  totalAmount: number;
  statusCode: number;
  responseStatus: string;
}

export interface PaymentSummaryDetailsList {
  paymentMode: string;
  amount: number;
}

export interface CustomerSearchRecordsResponse {
  records?: CustomerRecordsEntity[] | null;
  totalCount: number;
  startRecord: number;
  endRecord: number;
}
export interface CustomerRecordsEntity {
  id: string;
  phone: string;
  senderUserId: string;
  senderWorkspaceId: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  gstin?: string | null;
  businessPAN?: string | null;
  distributorCode: string;
  postalCode?: string | null;
  physicalAddress?: string | null;
  companyName: string;
  stateId?: string | null;
  countryId?: string | null;
  mobile?: string | null;
  cityName?: string | null;
  name?: string | null;
  email?: string | null;
  spaceName?: string | null;
  address?: null;
  profilePic?: null;
  wgstin?: string | null;
  workspaceMembersCount: number;
  customerGroups?: CustomerGroupsEntity[] | null;
}
export interface CustomerGroupsEntity {
  id: string;
  name: string;
  groupRefCode?: null;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  updatedBy?: null;
  parentGroupId?: string | null;
  lineage?: null;
  heritage?: null;
  groupsHierarchyDimensionsId: string;
}

export interface CustomerSearchRecordsRequest {
  includeWorkspaceMembers?: number;
  includeCustomerGroupAssignments?: number;
  pageNo?: number;
  pageSize?: number;
  searchKey?: string;
  workspaceId: string;
}

export interface CustomerPaymentFilter {
  customerName?: string[];
  customerCode?: string;
  pendingAmount?: {
    value: string;
    key: string;
  };
  paymentId?: string;
  status?: string[];
  includePendingPayments?: boolean;
  routeName?: string[];
  outstandingAmount?: {
    value: string;
    key: string;
  };
  InvoiceNumber?: string;
}

export interface CustomerListResponse {
  records?: Customer[];
  totalCount: number | null;
  startRecord: number | null;
  endRecord: number | null;
}

export interface BankAccount {
  id: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  accountNumber: string;
  accountHolderName: string;
  IFSCCode: string;
  bankName: string;
  bankCity: string;
  bankStateCode: string;
  bankCountryCode: string;
  utr: string;
  branch: string;
  micr: string;
  accessType: string;
  upiId: string;
  isUsedForSettlement: boolean;
  isUsedForCashBack: boolean;
  status: string;
}

export interface Profile {
  id: string;
}

export interface LastPayment {
  id: string;
  createdDate: Date;
  updatedDate: Date;
  sellerWorkspaceId: string;
  buyerWorkspaceId: string;
  inviteId: string;
  paymentDate: Date;
  amountPaid: number;
  allocatedAmount: number;
  currencyCode: string;
  status: string;
  paymentType: string;
  paymentMode: string;
  paymentProvider?: any;
  proofOfPayment?: any;
  approvedBy?: any;
  createdBy: string;
  paymentRefCode: string;
  instrumentNumber?: any;
  instrumentDate?: any;
  bankName?: any;
  bankAccountNumber?: any;
  bankReference?: any;
  channel?: any;
  cardNumber?: any;
  cardNetwork?: any;
  cardType?: any;
  bankCode?: any;
  upiId?: any;
  narration: string;
  source: string;
  teamMemberId: string;
}
export interface DueInvoice {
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
  gstin?: any;
  docNumber: string;
  status: string;
  invoiceStatus: string;
  workspaceId: string;
  inviteId: string;
  linkedWorkspacesId: string;
}

export interface PartyAccountBook {
  overdueAmount: number;
  lastPayment: LastPayment;
  dueInvoice: DueInvoice;
  totalCredit?: number;
  totalDebit?: number;
  openingBalance?: number;
  outStandingBalance?: number;
}

export interface Ledger {
  id: string;
  transactionDate: string;
  createdDate: string;
  updatedDate: string;
  sellerWorkspaceId: string;
  buyerWorkspaceId: string;
  inviteId: string;
  docNumber: string;
  narration: string;
  creditAmount: number;
  debitAmount: number;
  balance: number;
  transactionType: string;
}

export interface LedgerListResponse {
  partyAccountBook: Ledger[];
  totalPartyAccountBook: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}

export interface Visits {
  id: string;
  createdDate: string;
  updatedDate: string;
  userId: string;
  customerId: string;
  lat: string;
  lng: string;
  visitedDateTime?: string;
}

export interface CustomerInvoicesEntity {
  id: string;
  createdDate: string;
  updatedDate: string;
  referenceInvoiceNumber: string;
  supTyp: string;
  invoiceDate: string;
  invoiceAmount: number;
  irn: string;
  customerName: string;
  customerPhoneNumber?: string;
  docType: string;
  docNumber: string;
  invoiceStatus: string;
  workspaceId: string;
  inviteId: string;
  linkedWorkspacesId: string;
  eInvoice?: null[] | null;
  payments: any[];
  isSelected?: boolean;
  paidAmount?: string;
  dueDate: string;
  pendingAmount?: string;
  amountCleared: number;
  status: string;
  outStandingAmount: 0;
}
export interface CustomerPaymentInvoices {
  invoices?: CustomerInvoicesEntity[] | null;
  totalInvoices: number;
  startRecord: number;
  endRecord: number;
  pageNo: number;
}

export interface AccountDetails {
  virtualVpaId: string;
  vAccountId: string;
  inviteId: string;
  upi: string;
  accountNumber: string;
  ifsc: string;
  qrCode: string;
  statusCode: number;
  responseStatus: string;
}

export interface MessageHistory {
  id: string;
  createdDate: string;
  updatedDate: string;
  eventType?: string;
  inviteId: string;
  workspaceId: string;
  sentMessageCount: number;
  deleveredMessageCount: number;
  failedMessageCount: number;
  lastFailedMessageTime?: string;
  lastSuccessMessageTime: string;
  lastMessageBody: string;
}
export interface Customer {
  id: string;
  phone?: string;
  senderUserId: string;
  senderWorkspaceId: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  gstin?: string;
  businessPAN?: string;
  distributorCode: string;
  postalCode?: string;
  physicalAddress?: string;
  companyName: string;
  stateId?: string;
  countryId?: string;
  mobile?: string;
  cityName?: string;
  name?: string;
  email?: string;
  spaceName?: string;
  address: string;
  profilePic: string;
  wgstin?: string;
  workspaceMembersCount: number;
  bankAccount: BankAccount;
  profile: Profile;
  sellerWorkspaceId: string;
  inviteId: string;
  city: string;
  totalDebit: number;
  totalCredit: number;
  outStandingBalance: number;
  openingBalance: number;
  overdueAmount: number;
  partyAccountBook: PartyAccountBook;
  lastPayment: LastPayment;
  dueInvoice: DueInvoice;
  Ledger: LedgerListResponse;
  visits: Visits[];
  accountDetails: AccountDetails;
  Invoices: CustomerPaymentInvoices;
  Payments: PaymentTransaction;
  messageHistory?: MessageHistory;
  customerCode?: string;
  lastPaymentDate?: Date;
  dueDate?: Date;
  isSelected?: boolean;
}
