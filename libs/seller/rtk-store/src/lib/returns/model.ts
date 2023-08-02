export interface Returns {
  id: number;
  documentDate: string;
  customerName: string;
  customerId?: string;
  status: string;
  returnOrderNo: string;
  erpOrderNumber: string;
  returnAmt: string;
  batchCount: number;
  importSource: string;
}

export interface ReturnDrafts {
  id: number;
  documentDate: string;
  customerName: string;
  customerId?: string;
  status: string;
  returnOrderNo: string;
  erpOrderNumber: string;
  returnAmt: string;
  batchCount: number;
  importSource: string;
  templateNotFound: boolean;
  ticketCreated: boolean;
}

export interface BatchSearchRequest {
  sellerWorkspace: string;
  batchCodes: string[];
  includeProduct: boolean;
  includeInvoice: boolean;
  productVariantIds: number[];
  customerId: string;
}

export interface BatchSearchResponse {
  id: string;
  batchCode: string;
  expiryDate: string;
  manufactureDate: string;
  packsizes: number;
  divisionId: string;
  listPrice: string;
  category: string;
  productVariantId: number;
  productVariant: ProductVariant;
  returnQty?: number;
  invoiceLines?: InvoiceLine[];
  selectedInvoice?: InvoiceLine;
  pts?: number;
}

interface InvoiceLine {
  invoiceNumber: string;
  invoiceId: string;
  quantity: number;
  listPrice: number;
  lineTotal: number;
  lineTotalWithAdjustment: number;
  lineTotalWithTax: number;
}

interface ProductVariant {
  id: number;
  sku: string;
  skuName: string;
}

export interface CreateReturnRequest {
  sellerWorkspace: string;
  customerId: string;
  cfaId: string;
  importSource: string;
  orderPlacedAt: string;
  lines: CreateReturnLine[];
}

export interface CreateReturnLine {
  productVariantId: number;
  invoiceId: string;
  batchId: string;
  quantity: number;
  invoiceNumber: string;
}

export interface Return {
  id: number;
  documentDate: null;
  customerId: string;
  status: string;
  createdBy: string;
  createdByName: string;
  userType: string;
  subTotal: number;
  grossTotal: number;
  cfaId: string;
  cfaName: null;
  refOrderNumber: string;
  createdAt: Date;
  updatedAt: Date;
  skucount: number;
  taxAmount: number;
  totalQuantity: number;
  importSource: string;
  lines: ReturnLine[];
}

export interface ReturnLine {
  batchId: string;
  cfaType: null;
  category: string;
  createdAt: Date;
  updatedAt: Date;
  quantity: number;
  erpOrderNumber: null;
  sku: null;
  status: string;
  returnOrderId: number;
  unitPrice: number;
  linePrice: number;
  id: number;
  productVariantId: number;
  invoiceLineSummary: ReturnInvoiceLineSummary;
}

export interface ReturnInvoiceLineSummary {
  totalQty: number;
  totalAmount: string;
  invoicedItem: number;
  invoiceLines: any[];
}

export interface SubmitReturnRequest {
  sellerWorkspace: string;
  returnOrderId: number;
  status: string;
  customerId: string;
}
