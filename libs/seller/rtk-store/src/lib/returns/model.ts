import { invoiceLineSummary } from '../orders';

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
export interface ReturnDetailsData {
  data: {
    id: number;
    createOn: string;
    erpOrderNumber: string;
    importSource: string;
    skuCount: number;
    returnAmt: string;
    customerName: string;
    divisions: Division[];
    returns: ReturnDetails[];
    totalRecords: number;
    startRecord: number;
    endRecord: number;
  };
}

interface Division {
  divisionId: string;
  divisionName: string;
}

export interface ReturnDetails {
  batchNumber: string;
  status: string;
  title: string;
  skuCode: string;
  quantity: number;
  expiryDate: string;
  invoiceNumber: string;
  pts: string;
  category: string;
  cfaType: string;
  cfaRemarks: string;
}

export interface GetReturnsRequest {
  includeProduct: boolean;
  pageNo: number;
  pageSize: number;
  customerId: string;
  includeSummary?: boolean;
  userType: string;
  filters?: Partial<{
    status?: string[];
    importSources?: string[];
    cfaIds?: string[];
    returnAmountRange?: Partial<{
      minAmount?: number;
      maxAmount?: number;
    }>;
  }>;
}

export interface BatchSearchRequest {
  sellerWorkspace: string;
  batchCodes: string[];
  includeProduct: boolean;
  includeInvoice: boolean;
  productVariantIds: number[];
  customerId: string;
  doPartialSearch: boolean;
}

export interface BatchSearchResponse {
  id: string;
  batchCode: string;
  expiryDate: string;
  manufactureDate?: string;
  packsizes?: number;
  divisionId?: string;
  listPrice?: string;
  category: string;
  productVariantId?: number;
  productVariant?: ProductVariant;
  invoiceLines?: InvoiceLine[];
}

interface InvoiceLine {
  invoiceNumber: string;
  invoiceId?: string;
  quantity?: number;
  listPrice?: number;
  lineTotal?: number;
  lineTotalWithAdjustment?: number;
  lineTotalWithTax?: number;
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

export interface CreateReturnData {
  id: string;
  batches?: BatchSearchResponse[];
  selectedBatch: BatchSearchResponse;
  productVariant: { id: number; sku: string; name: string };
  selectedInvoice?: InvoiceLine;
  quantity: number;
  deleted: boolean;
  type?: string;
  status?: string;
}

export interface CreateReturnLine {
  productVariantId: number;
  sku?: string;
  invoiceId?: string;
  batchId: string;
  batchCode?: string;
  quantity: number;
  invoiceNumber?: string;
  category: string;
}

export interface ReturnOrder {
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
  cfaName: string;
  refOrderNumber: string;
  erpOrderNumber: string;
  createdAt: string;
  updatedAt: string;
  skucount: number;
  taxAmount: number;
  totalQuantity: number;
  importSource: string;
  lines: ReturnOrderLine[];
}

export interface ReturnOrderLine {
  batchNumber: string;
  batchId: string;
  cfaType: string | null;
  remarks: string[];
  expiryDate: string;
  category: string;
  createdAt: string;
  updatedAt: string;
  quantity: number;
  erpOrderNumber: string;
  sku: string;
  lines: ReturnLine[];
  productVariant?: ProductVariant;
  unitPrice: string;
  invoiceLineSummary: invoiceLineSummary;
  returnType?: string;
  status?: string;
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
  productVariant: ProductVariant;
}

interface ProductVariant {
  id: number;
  sku: string;
  listPrice: number;
  name: string;
}

export interface FetchReturnOrdersResponse {
  totalSubmitted: number;
  pendingForApproval: number;
  pendingToReceive: number;
  creditReceived: number;
  returnOrders: ReturnOrder[];
  totalRecords: number;
  startRecord: number;
  endRecord: number;
  status: string;
  allStatus: { status: string }[];
  importSources: { importSource: string }[];
  cfaIds: { cfaId: string; cfaName: string | null }[];
}

export interface GetReturnOrderRequest {
  returnOrderId: string;
  includeProduct: boolean;
}

export interface FetchReturnOrderDetailsResponse {
  id: number;
  documentDate: string; // Assuming documentDate is always a string in ISO 8601 format.
  customerId: string;
  status: string;
  createdBy: string;
  createdByName: string;
  userType: string;
  subTotal: number;
  grossTotal: number;
  cfaId: string;
  cfaName: string;
  refOrderNumber: string;
  createdAt: string; // Assuming createdAt and updatedAt are always strings in ISO 8601 format.
  updatedAt: string;
  skucount: number;
  taxAmount: number;
  totalQuantity: number;
  importSource: string;
  lines?: ReturnOrderLine[];
  invoiceLineSummary?: ReturnInvoiceLineSummary;
  batchNumberList:string[];
  statusList:string[];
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

export interface DeleteReturnRequest {
  sellerWorkspace: string;
  customerId: string;
  cfaId: string;
  returnOrderId: number;
}

export interface UpdateReturnRequest {
  sellerWorkspaceId: string;
  customerId: string;
  status: string;
  returnOrderId: number;
  lines: UpdateReturnLine[];
}

export interface UpdateReturnLine {
  productVariantId: number;
  quantity: number;
  returnType: string;
  status: string;
}

export interface UploadReturnFileRequest {
  customerId: string;
  importSource: string;
  parserType: string;
  cfaId: string;
}

export interface UploadReturnFileResponse {
  id: number
  documentDate: string
  customerId: string
  status: string
  createdBy: string
  createdByName: string
  userType: string
  subTotal: number
  grossTotal: number
  cfaId: string
  cfaName: any
  refOrderNumber: string
  createdAt: string
  updatedAt: string
  skucount: number
  taxAmount: number
  totalQuantity: number
  importSource: string
  lines: ReturnUploadLine[]
}

export interface ReturnUploadLine {
  batchId: string
  cfaType: any
  category: string
  returnType: any
  createdAt: string
  updatedAt: string
  quantity: number
  sku: any
  status: string
  returnOrderId: number
  unitPrice: number
  linePrice: number
  id: number
  productVariantId: number
  invoiceLineSummary: InvoiceLineSummary
  erpOrderNumber: any
}

export interface InvoiceLineSummary {
  totalQty: number
  totalAmount: string
  invoicedItem: number
  invoiceLines: any[]
}
