export interface InvoiceBysellerRequest {
  sellerWorkspaceId?: string;
  buyerWorkspaceId?: string;
  inviteId?: string;
  pageNo?: number;
  pageSize?: number;
  sortBy?: string;
  sortDirection?: string;
  startDate?: string;
  endDate?: string;
  invoiceStatus?: string;
}

export interface ListInvoices {
  invoices: Invoice[];
  totalInvoices: number;
  startRecord: number;
  endRecord: number;
}

export interface InvoiceLine {
  erpOrderNumber: string;
  refOrderNumber: string;
  trackPONumber: string;
  sku: string;
  invoicedQuantity: number;
  bouncedQuantity: number;
  freeQuantity: null | number;
  listPrice: number;
  listPriceWithTax: number;
  lineTotalWithTax: number;
  lineTotal: number;
  SGSTAmount: number;
  CGSTAmount: number;
  IGSTAmount: number;
  GSTRate?: number;
  lineDiscount: number;
  batchId: string;
  name: string;
  skuCode: string;
  PTR: number;
  expiryDate: string;
  PTS: number;
  MRP: number;
  batchCode: string;
  batchExpiryDate: string;
  taxApplied: number;
  orderedDate: string;
  orderedQuantity?: number;
  InvoiceMRP?: number;
  InvoicePTR?: number;
  productTitle?: string;
  ptrDiscAmt?: number;
}

export interface Invoice {
  isSelected?: boolean;
  id: string;
  createdDate: string;
  updatedDate: string;
  referenceInvoiceNumber: string;
  supTyp: string;
  invoiceDate: string;
  dueDate: string;
  invoiceAmount: number;
  invoiceAmountWithAdjustment: number;
  invoiceAmountBase: number;
  LRNumber: string;
  LRDate: null | string;
  lines: InvoiceLine[];
  paidAmount: number;
  taxApplied: number;
  irn: string;
  customerName: string;
  docType: string;
  gstin?: string;
  docNumber: string;
  status: string;
  invoiceStatus: string;
  narration?: string;
  workspaceId: string;
  inviteId: string;
  docs?: InvoiceDocs[];
  info?: string;
  url?: string;
  linkedWorkspacesId: string;
  locationId?: string;
  payments: InvPayment[];
  paymentDate?: string;
  outStandingAmount: number;
  refOrderNumber: string[];
  erpOrderNmber?: string;
  invoicesId?: string;
  description?: string;
  refOrderNumbers?: string[];
  orderIds?: number[];
  orderId: number;
  messageStatus?: any;
}

interface InvoiceDocs {
  filename: string;
  doctype: string;
  subtype: string;
  mimetype: string;
  url: string;
}

export interface InvoiceDetailsRequest {
  workspaceId: string;
  inviteId: string;
}

export interface CustomersEntity {
  sellerWorkspaceId: string;
  buyerWorkspaceId: string;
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
  lastPaidInvoice?: LastPaidInvoice | null;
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
  docNumber?: string | undefined;
}

export interface LastPaidInvoice {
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
  narration?: any;
  workspaceId: string;
  inviteId: string;
  linkedWorkspacesId: string;
}

export interface workspaceDetails {
  id: string;
  spaceName: string;
  location: number[];
  address?: Address1;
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

export interface Address1 {
  neighborhood: string;
  suburb: string;
  apartment: string;
  postcode: string;
  city: string;
  state: string;
  country: string;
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
export interface AccountDetailsResponse {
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
export interface AccountDetailsRequest {
  inviteId: string;
}
export interface AccountDetails {
  virtualVpaId: '';
  vAccountId: '';
  accountNumber: '';
  ifsc: '';
  qrCode: '';
}

export interface InvoicesEntity {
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
  payments?: any[];
  isSelected?: boolean;
  paidAmount?: number;
  dueDate: string;
  pendingAmount?: number;
  amountCleared: number;
  status: string;
  outStandingAmount?: number;
}
export interface CustomerInvoicesRequest {
  sellerWorkspaceId: string;
  includeDueInvoice?: boolean;
  includeInvoiceDetails?: boolean;
  status?: string;
  inviteId?: string;
  includeLastPayment?: boolean;
  startDate?: string;
  endDate?: string;
  pageNo?: number;
  pageSize?: number;
  includeOverDue?: boolean;
  searchKey?: string;
  customerCode?: string;
  inviteIds?: string[];
  customerGroupIds?: any[];
  mobileNumber?: string;
  outstandingAmount?: string;
  includeOpeningBalance?: boolean;
  includeCredit?: boolean;
  divisionId?: string;
}
export interface CustomerInvoicesResponse {
  customers: Customer[];
  totalRecords: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}

export interface Customer {
  sellerWorkspaceId: string;
  inviteId: string;
  companyName: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  outStandingBalance: number;
  overdueAmount: number;
  totalDebit: number;
  totalCredit: number;
  lastPayment?: LastPayment;
  dueInvoice?: DueInvoice;
  openingBalance?: number;
  closingBalance: number;
  lastPaidInvoice: any;
  totalInvoices: number;
  customerCode: string;
  creaditAmount?: number;
  creaditNoteCount?: number;
  creditDays?: number;
  creditLimit?: number;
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
  gstin: any;
  docNumber: string;
  status: string;
  invoiceStatus: string;
  narration: any;
  workspaceId: string;
  inviteId: string;
  linkedWorkspacesId: string;
}

export interface SelectedInvoices {
  docNumber: string;
  invoiceAmount: number;
  invoiceDate?: string;
  paidAmount?: number;
}

export interface InvoiceRequest {
  endDate?: string;
  startDate?: string;
  pageNo?: number;
  pageSize?: number;
  sortBy?: string;
  sortDirection?: string;
  workspaceId: string;
  inviteId?: string;
  invoiceStatus?: string;
  searchKey?: string;
  dispatchFilter?: boolean;
  body?: { invoiceIds?: string[]; docNumbers?: string[] };
  filterPending?: boolean;
}
interface CustomerData {
  customerId: string;
  name: string;
}

export interface InvoiceList {
  invoices: Invoice[];
  totalInvoices: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
  customers: CustomerData[];
  summary: {
    invoiceStatus: string[];
  };
  aggregation: {
    totalInvoiceAmount: number;
    totalPaidAmount: number;
    dueAmount: number;
  };
}

export interface InvPayment {
  invoiceId: string;
  id: string;
  amountPaid: number;
  paymenDate: Date;
  amountCleared: number;
  paymentRefCode: string;
  paymentMode: string;
  paymentType: string;
  status: string;
  bankName: string;
  bankAccountNumber: string;
  bankReference: string;
  bankCode: string;
  channel: string;
  cardNumber: string;
  cardNetwork: string;
  cardType: string;
  upiId: string;
  instrumentDate: string;
  instrumentNumber: string;
}

export interface InvoiceLine {
  erpOrderNumber: string;
  refOrderNumber: string;
  trackPONumber: string;
  sku: string;
  invoicedQuantity: number;
  bouncedQuantity: number;
  freeQuantity: null | number;
  listPrice: number;
  listPriceWithTax: number;
  lineTotalWithTax: number;
  SGSTAmount: number;
  CGSTAmount: number;
  IGSTAmount: number;
  lineDiscount: number;
  batchId: string;
  name: string;
  skuCode: string;
  PTR: number;
  expiryDate: string;
  PTS: number;
  MRP: number;
  batchCode: string;
  batchExpiryDate: string;
  taxApplied: number;
  orderedDate: string;
  orderedQuantity?: number;
  InvoiceMRP?: number;
  InvoicePTR?: number;
  productTitle?: string;
}

export interface CommunicationRequest {
  workspaceId: string;
  invoiceId: string;
  communicationType: string;
  communicationEvent: string;
}

export interface CommunicationResponse {
  body: string;
  statusCode: number;
  responseStatus: string;
  subject?: string;
}

export interface InvoiceCommunicationRequest {
  workspaceId: string;
  invoiceIds: string[];
  communicationType: string;
  communicationEvent: string;
}

export interface InvoiceUpdateRequest {
  workspaceId: string;
  inviteId: string;
  docNumber: string;
  invoiceStatus: string;
}
export interface CommunicationTemplateDataRequest {
  workspaceId: string;
  invoiceId: string;
  communicationType: string;
  communicationEvent: string;
}
export interface CommunicationTemplateDataResponse {
  subject: string;
  body: string;
}

export interface TriggerShareEventRequest {
  invoiceIds: string[];
  communicationType: string;
  communicationEvent: string;
  workspaceId: string;
}

export interface InvoiceIds {
  invoices: string[];
  total: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}

export interface InvoiceIdsRequest {
  endDueDate?: string;
  startDueDate?: string;
  workspaceId: string;
}

export interface InvoiceFilter {
  workspaceId: string;
  endDueDate: string;
  startDueDate: string;
  customerCode: string[];
  customerIds: string[];
  customerGroupId: string[];
  pendingAmount: string;
  pendingAmountOperation: string;
}

export interface FilteredInvoices {
  totalInvoiceAmount: number;
  totalPaidAmount: number;
  pendingAmount: number;
  formatedInvoices: FormatedInvoice[];
  total: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}

export interface FormatedInvoice {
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
  gstin: null;
  docNumber: string;
  status: string;
  invoiceStatus: string;
  narration: null;
  workspaceId: string;
  inviteId: string;
  docs: null;
  info: null;
  url: null;
  linkedWorkspacesId: string;
  locationId: null;
}

export interface BillDetail {
  customer: {
    name: string;
    phoneNumber: string;
  };
  seller: {
    name: string;
    phoneNumber: string;
  };
}

export interface PaymentInvoicesPayloadProps {
  workspaceId: string;
  inviteId?: string;
  sortBy: string;
  sortDirection: string;
  startDate?: string;
  endDate?: string;
  customerName?: string;
  status?: string[];
  invoiceStatus?: string;
  pageSize: number;
  pageNo: number;
  docNumber?: string;
  invoiceDate?: string;
  createdDate?: string;
  searchKey?: string;
  isNoNeedToDispatch?: boolean;
  customerCode?: string[];
  customerIds?: string[];
  customerGroupId?: string[];
  pendingAmount?: string;
  pendingAmountOperation?: string;
}

export interface GraphDataRequest {
  startDate: string;
  endDate: string;
  workspaceId: string;
}

interface InvoiceAgingGraphData {
  countInvoices: number;
  valueInvoices: number;
  durationType: string;
}

export interface InvoiceReportsGraphData {
  xAxis: string;
  fromDate: string;
  toDate: string;
  countInvoices: number;
  valueInvoices: number;
}

export interface GraphDataRequest {
  startDate: string;
  endDate: string;
  workspaceId: string;
}

interface InvoiceAgingGraphData {
  countInvoices: number;
  valueInvoices: number;
  durationType: string;
}
export type InvoiceAgingGraphDataResponse = Array<InvoiceAgingGraphData>;

export interface InvoiceReportsGraphData {
  xAxis: string;
  fromDate: string;
  toDate: string;
  countInvoices: number;
  valueInvoices: number;
}

export type InvoiceReportsGraphDataResponse = Array<InvoiceReportsGraphData>;

export interface InvoiceDetailsRequest {
  workspaceId: string;
  inviteId: string;
}

export interface CreateInvoiceRequest {
  workspaceId: string;

  invoiceAmount?: number;
  invoiceDate?: string;
  dueDate?: string;
  docNumber: string;
  inviteId: string;
  orderIds?: number[];
  itemList?: ItemList[];
  isVersionTwo?: boolean;
  description?: string;
  docs?: string;
  dontPublishEvent?: boolean;
}

export interface ItemList {
  sku: string;
  erpOrderNumber?: string;
  Qty?: number;
  Unit?: string;
  UnitPrice?: number;
  lineTotal?: number;
  lineTotalWithTax?: number;
  lineDiscount?: number;
  ptrDiscAmt?: number;
  Discount?: number;
  AssAmt?: number;
  GstRt?: number;
  CgstAmt?: number;
  IgstAmt?: number;
  SgstAmt?: number;
  batchNo?: string;
  expiryDate?: string;
  packSize?: number;
  divisionCode?: string;
  TDSRate?: number;
  TCSRate?: number;
  TDSAmount?: number;
  TCSAmount?: number;
  UTGSTRate?: number;
  UTGSTAmount?: number;
  discountPercent?: number;
  MRP?: number;
  PTR?: number;
  productTitle?: string;
  freeQuantity?: number;
}

export interface InvoiceParsedDataRequest {
  sellerWorkspaceId?: string;
  body: any;
}

export interface DispatchNoteParsedDataRequest {
  workspaceId?: string;
  body: any;
}

export interface InvoiceParsedDataResponse {
  invoiceNumber?: string;
  invoiceDate?: string;
  invoiceAmount?: string;
  dueDate?: string;
  note?: string;
  totalAmount: string;
  deliveryNote: string;
  motorVehicleNo: string;
  otherReferences: string;
  buyersOrderNo: string;
  dispatchDocNo: string;
  deliveryNoteDate: string;
  dispatchedThrough: string;
  destination: string;
  lrNo: string;
  Pincode?: string;
  termsOfDelivery: string;
  paymentStatus: string;
  transactionDate: string;
  transactionTime: string;
  upiTransactionId: string;
  bankTransactionId: string;
  SenderPhoneNumber: string;
  ShipToPhoneNumber: string;
  SenderGstin: string;
  irn: string;
  eWayBillNumber: string;
  paymentMode: string;
  upiId: string;
  bankReference: string;
  amountPaid: string;
  paymentDate: string;
}

export interface DispatchNoteParsedDataResponse {
  // invoiceNumber?: string;
  // invoiceDate?: string;
  // invoiceAmount?: string;
  // dueDate?: string;
  // note?: string;
  // totalAmount: string;
  // deliveryNote: string;
  // motorVehicleNo: string;
  // otherReferences: string;
  // buyersOrderNo: string;
  // dispatchDocNo: string;
  // deliveryNoteDate: string;
  // dispatchedThrough: string;
  // destination: string;
  // lrNo: string;
  // Pincode?: string;
  // termsOfDelivery: string;
  // paymentStatus: string;
  // transactionDate: string;
  // transactionTime: string;
  // upiTransactionId: string;
  // bankTransactionId: string;
  // SenderPhoneNumber: string;
  // ShipToPhoneNumber: string;
  // SenderGstin: string;
  // irn: string;
  // eWayBillNumber: string;
  // paymentMode: string;
  // upiId: string;
  // bankReference: string;
  // amountPaid: string;
  // paymentDate: string;

  parsedText: {
    response: {
      extracted_data: Record<string, string>;
    };
  };
  statusCode: number;
  responseStatus: string;
}

export interface createDispatchNoteReq {
  id?: string;
  type?: string;
  docs?: Docs;
  inviteId: string;
  workspaceId: string;
  dispatchDocNumber: string;
  dispatchDate: string;
  numOfBoxes?: string;
  totalWeightINKg?: string;
  transporterName?: string;
  vehicleNumber?: string;
  driverName?: string;
  driverPhone?: string;
  destinationCity?: string;
  destinationZipCode?: string;
  destinationAddress?: string;
  termsOfDelivery?: string;
  orderIds?: number[];
  invoiceIds?: string[];
  deliveryDate?: string;
  channelId?: string;
}
export interface createDispatchNoteResponse {
  dispatchDocNumber: string;
  dispatchDate: string;
  numOfBoxes: string;
  totalWeightINKg: string;
  transporterName: string;
  vehicleNumber: string;
  driverName: string;
  driverPhone: string;
  destinationCity: string;
  destinationZipCode: string;
  destinationAddress: string;
  termsOfDelivery: string;
  orderId: number;
  invoiceId: number;
  deliveryDate: string;
  id: string;
  createdDate: string;
  updatedDate: string;
  statusCode: number;
  responseStatus: string;
}
export interface createDispatchNoteReq {
  workspaceId: string;
  dispatchDocNumber: string;
  dispatchDate: string;
  numOfBoxes?: string;
  totalWeightINKg?: string;
  transporterName?: string;
  vehicleNumber?: string;
  driverName?: string;
  driverPhone?: string;
  destinationCity?: string;
  destinationZipCode?: string;
  destinationAddress?: string;
  termsOfDelivery?: string;
  deliveryDate?: string;
  type?: string;
}

export interface DispatchListRequest {
  workspaceId: string;
  body?: DispatchListBody;
  dispatchFilter?: boolean;
}

export interface DispatchListBody {
  invoiceId?: string;
  orderId?: number;
  transporterName?: string;
  vehicleNumber?: string;
  driverName?: string;
  driverPhone?: string;
  destinationCity?: string;
  destinationZipCode?: string;
  sortBy?: string;
  sortDirection?: string;
  searchKey?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  pageSize?: number;
  status?: string;
  customerId?: string[];
}

export interface DispatchListResponse {
  dispatchList: DispatchList[];
  customers: CustomerData[];
  totalRecords: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}

export interface DispatchList {
  id: string;
  createdDate: string;
  updatedDate: string;
  dispatchDocNumber: string;
  dispatchDate: string;
  type: string;
  status: string;
  customerName: string;
  numOfBoxes: number;
  totalWeightINKg: number;
  transporterName: string;
  vehicleNumber: string;
  workspaceId: string;
  inviteId: string;
  isArchived: boolean;
  driverName: string;
  driverPhone: string;
  destinationCity: string;
  destinationZipCode: string;
  destinationAddress: string;
  termsOfDelivery: string;
  orderIds: string[];
  docs: Docs;
  invoiceId?: string;
  deliveryDate: string;
}
interface orderDisptach {
  orderId: string;
  refOrderNumber: string;
}
export interface DispatchListDetailsRes {
  id: string;
  createdDate: string;
  updatedDate: string;
  dispatchDocNumber: string;
  dispatchDate: string;
  type: string;
  status: string;
  numOfBoxes: number;
  totalWeightINKg: number;
  transporterName: string;
  vehicleNumber: string;
  workspaceId: string;
  inviteId: string;
  isArchived: boolean;
  driverName: string;
  driverPhone: string;
  destinationCity: string;
  destinationZipCode: string;
  destinationAddress: string;
  termsOfDelivery: string;
  orderIds: string[];
  docs: Docs;
  orders: orderDisptach[];
  invoiceId: string;
  deliveryDate: string;
  statusCode: number;
  responseStatus: string;
  invoice?: Invoice;
}

export interface ScheduleInvoiceReminderReq {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    id: string;
    scheduledTime: string;
    triggerDays: number;
    triggerCondition: string;
    customerSegmentChannelId: string;
  };
}

export interface ScheduleInvoiceReminderRes {
  message: string;
}

export interface DeleteInvoiceReminderReq {
  params: {
    sellerWorkspaceId: string;
  };
  body: { workspaceId: string; paymentReminderId: string };
}

export interface DeleteInvoiceReminderRes {
  message: string;
}

export interface GetInvoiceRemindersReq {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    workspaceId: string;
  };
}

export interface PaymentReminderItem {
  id: string;
  workspaceId: string;
  scheduledTime: string;
  triggerDays: number;
  triggerCondition: string;
}

export interface GetInvoiceRemindersRes {
  data: PaymentReminderItem[];
}

export type Docs = Partial<Record<DispatchNoteEnum, string>>;

export enum DispatchNoteEnum {
  INVOICE = 'invoice',
  LORRY_RECEIPT = 'lorry_receipt',
  COURIER_RECEIPT = 'courier_receipt',
  E_WAY_BILL = 'e_way_bill',
  DELIVERY_CHALLAN = 'delivery_challan',
}

export enum DispatchStatus {
  DELIVERED = 'Delivered',
  DISPATCHED = 'Dispatched',
}

export enum TransactionTypeEnum {
  INVOICE = 'INV',
  PAYMENT = 'PYMNT',
  DEBITNOTE = 'DN',
  CREDITNOTE = 'CN',
  SELLERPAYMENT = 'SPMNT',
  PURCHASEINVOICE = 'PINV',
  JOURNALDEBIT = 'JDR',
  JOURNALCREDIT = 'JCR',
  ADJUSTMENT = 'ADJ',
}

export interface TransactionType {
  transactionType?: TransactionTypeEnum | null;
  externalDescription?: string;
  erpTransactionType?: string;
  workspaceId: string;
  createdDate?: string;
  updatedDate?: string;
  id?: string;
  hasLedgerRecordExists?: boolean;
}

export interface WorkspaceTransactionTypeMapRequest {
  workspaceId: string;
  body: {
    transactionTypes: TransactionType[];
  };
}

export interface WorkspaceTransactionTypeMapResponse {}

export interface GetTransactionTypeMapRequest {
  workspaceId: string;
}

export interface GetTransactionTypeMapResponse {
  data: TransactionType[];
  statusCode: number;
  responseCode: string;
}

export interface DeleteTransactionTypeMapRequest {
  workspaceId: string;
  transactionTypeId: string;
}

export interface DeleteTransactionTypeMapResponse {}

export interface ValidateTransactionTypeRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    transactionType: string;
  };
}

export interface ValidateTransactionTypeResponse {}
