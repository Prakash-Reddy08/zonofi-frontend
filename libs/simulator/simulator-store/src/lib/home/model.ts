import { Product, ProductVariants } from '../products';
import { Principal } from '../workspace';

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
  overDueAmount?: number;
  totalLimit?: number;
  availableLimit?: number;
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
export interface CumulativeCampaignsReq {
  workspaceId: string;
}
// key will be sellerWorkspaceId
export type CumulativeCampaignsRes = Record<string, CumulativeCampaign[]>;

export interface CumulativeCampaign {
  spaceName: string;
  imageUrl: string;
  saleType: string;
  description: string;
}

export interface CumulativeCampaignDetails extends Principal {
  imgUrl: string;
}

export interface AllProductsRes {
  total: number;
  startRecord: number;
  endRecord: number;
  products: Product[];
  status: string;
  statusCode: number;
  input: Input;
}

interface Input {
  skip: number;
  sort: Sort;
  take: string;
  term: string;
}

export interface Sort {
  productId: string;
}

export interface AllProductsReq {
  workspaceId: string;
  params?: {
    pageNo?: number;
    pageSize?: number;
    sellerWorkspaceId: string;
  };
  body: AllProductBody;
}

interface AllProductBody {
  searchKey?: string;
  skuCode?: string;
  sortDirection: string;
  sortBy?: string;
  inventoryFilter?: string;
  stockFilter?: string;
  divisionIds?: string[];
  cfaIds?: string[];
  statusFilter?: string;
  collectionIds?: string[];
  excludeSummary: boolean;
}
export interface CumulativePrincipal {
  spaceName: string;
  customerInviteId: string;
  sellerworkspaceId: string;
  products: CumulativeProduct[];
}

export interface CumulativeProduct {
  productVariantId: number;
  imageUrl: string;
  productName: string;
  qnty: string;
  price: number;
  ptr: number;
  margin: number;
  MOQ: number;
  principalName?: string;
}

export interface CumulativeSchemesReq {
  workspaceId: string;
  body: {};
}

export type CumulativeSchemesRes = CumulativeScheme[];

export interface CumulativeScheme {
  type: string;
  allConditions: any;
  allActions: any;
  promotionType: string;
  startsAt: string;
  endsAt: string;
  couponCode: any;
  promotionCode: string;
  enabled: boolean;
  id: number;
  name: string;
  promotionMetaData: PromotionMetaData;
  divisionCFAPromotion: any[];
  workspaceId: string;
}

export interface PromotionMetaData {
  id: string;
  minQtyASC: number;
  freeQtyASC: number;
  discountASC: string;
  productVariant: ProductVariants;
  promotionMetaDataLine: PromotionMetaDataLine[];
}

export interface PromotionMetaDataLine {
  stateCode: string;
  customerCode: string;
}
