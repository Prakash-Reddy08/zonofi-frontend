export interface OrderRequest {
  sellerWorkspaceId: string;
  customerId: string;
  requestedTotalItems?: number;
  orderIds?: number;
}

export interface OrdersState {
  data: Order[];
  isLoading: boolean;
  error: string;
}

export interface Order {
  id: number;
  documentDate: Date;
  customerId: string;
  status: string;
  orderConfirmationETA: string;
  subTotal: string;
  subTotalWithTax: string;
  total: string;
  totalWithTax: string;
  suggestedOrderNumber: string;
  refOrderNumber: string;
  erpOrderNumber: string;
  erpOrderDate: Date;
  generationType: string;
  isEditEventTriggered: boolean;
  editedByUserId: string;
  eventTimestamp: Date;
  orderHistory: OrderHistory[];
  lineCount: LineCount;
  lineCountBySkuType: LineCountBySkuType[];
  getBilledOrderLineCountByNumber: GetBilledOrderLineCountByNumber[];
}

export interface LineCount {
  edited: number;
  opted: number;
  total: number;
}

export interface LineCountBySkuType {
  skuType: string;
  skuTypeLabel: string;
  totalLines: number;
  linesOpted: number;
}

export interface OrderHistory {
  id: string;
  orderId: number;
  status: string;
  createdDate: Date;
  subTotal: string;
  subTotalWithTax: string;
  total: string;
  totalWithTax: string;
}

export interface GetBilledOrderLineCountByNumber {
  billingRefNumber: string;
  totalLines: number;
  invoiceAmount: number;
  invoiceDate: Date;
}
