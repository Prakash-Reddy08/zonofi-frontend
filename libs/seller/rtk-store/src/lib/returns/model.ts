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

export interface ReturnDrafts{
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
  templateNotFound:boolean;
  ticketCreated:boolean;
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
    totalRecords:number;
    startRecord:number;
    endRecord:number;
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
  includeSummary?:boolean;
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


export interface ReturnOrder {
  id: number;
  documentDate: string | null;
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
  erpOrderNumber:string;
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
  totalSubmitted:number;
  pendingForApproval:number;
  pendingToReceive:number;
  creditReceived:number;
  returnOrders: ReturnOrder[];
  totalRecords: number;
  startRecord: number;
  endRecord: number;
  status: string;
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
  lines: ReturnOrderLine[];
}