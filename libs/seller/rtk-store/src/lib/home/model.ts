export interface PrincipalLedgerRequestParams {
  partyWorkspaceId: string;
  fromDate: string;
  toDate: string;
}

export interface PrincipalLedgerResponse {
  openingBalance?: number;
  openingBalanceType?: string;
  closingBalance?: number;
  closingBalanceType?: string;
  creditAmount?: number;
  debitAmount?: number;
  outStandingBalance?: number;
  creditLimit?: number;
}

export interface ClaimRequestParams {
  sellerWorkspaceId: string;
  customerId: string;
  requestedTotalItems: number;
}

export interface Claim {
  id: string;
  documentDate: any;
  customerId: string;
  status: string;
  createdDate: string;
  claimMonth: string;
  claimYear: string;
  claimCode: string;
  claimSubmissionDate: any;
  claimLockTime: string;
  claimedAmount: number;
  approvedAmount: any;
  taxAmount: number;
  invoiceRefNumber: any;
  invoiceDate: any;
  creditNoteNumber: any;
  creditNoteDate: any;
  creditNoteAmount: any;
  ABIApprovalDate: any;
  validatedDate: any;
  irn: any;
  activitiesCount: ActivitiesCount;
  remarks: any[];
}

interface ActivitiesCount {
  totalActivities: number;
  teamActivities: number;
  claimedActivities: number;
}

export interface OrderRequest {
  sellerWorkspaceId: string;
  customerId: string;
  requestedTotalItems?: number;
  orderIds?: number;
  workspaceId: string;
}

export interface OrderResponse {
  id: number;
  documentDate: string;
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
  erpOrderDate: string;
  generationType: string;
  isEditEventTriggered: boolean;
  editedByUserId: string;
  eventTimestamp: string;
  orderHistory: OrderHistory[];
  lineCount: LineCount;
  lineCountBySkuType: LineCountBySkuType[];
  getBilledOrderLineCountByNumber: GetBilledOrderLineCountByNumber[];
}

interface LineCount {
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

interface OrderHistory {
  id: string;
  orderId: number;
  status: string;
  createdDate: string;
  subTotal: string;
  subTotalWithTax: string;
  total: string;
  totalWithTax: string;
}

export interface GetBilledOrderLineCountByNumber {
  billingRefNumber: string;
  totalLines: number;
  invoiceAmount: number;
  invoiceDate: string;
}

export interface CumulativeOrderResponse {
  totalOrders: string;
  totalOrderedAmount: string;
}

export interface CumulativeOrderRequest {
  principalWorkspaceId: string;
  sellerWorkspaceId: string;
  params: {
    customerWorkspaceId: string;
  };
  body: {
    startDate: string;
    endDate: string;
  };
}

export interface CumulativeReturnsRequest {
  principalWorkspaceId: string;
  params: {
    customerWorkspaceId: string;
    sellerWorkspaceId: string;
  };
  body: {
    startDate: string;
    endDate: string;
  };
}
export interface CumulativeReturnResponse {
  totalReturns: string;
  totalReturnAmount: string;
}
