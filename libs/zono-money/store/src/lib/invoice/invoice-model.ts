export interface Invoice {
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
  docs?: string;
  info?: string;
  url?: string;
  linkedWorkspacesId: string;
  locationId?: string;
  payments: InvPayment[];
  paymentDate?: string;
  outStandingAmount: number;
  refOrderNumbers: string[];
  erpOrderNmber?: string;
  description?: string;
  dueInDays?: number;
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

interface InvPayment {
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
export interface InvoiceDetailsRequest {
  workspaceId: string;
  invoiceId: string;
  customerId: string;
}

export interface InvoiceList {
  invoices: Invoice[];
  totalInvoices: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
  customers: CustomerData[];
}

interface CustomerData {
  customerId: string;
  name: string;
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
  body?: { invoiceIds?: string[]; docNumbers?: string[] };
}
