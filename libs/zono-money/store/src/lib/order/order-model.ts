export interface OrderDetailsRequest {
  workspaceId: string;
  orderId: number;
  body: OrderDetailsRequestBody;
}

export interface OrderDetailsRequestBody {
  includeInvoice: boolean;
  includeTax: boolean;
  includeCustomer: boolean;
  includePromotions: boolean;
  customerId: string;
}

export interface OrderDetailsResponse {
  id: number;
  documentDate: string;
  customerId: string;
  status: string;
  createdBy: string;
  createdByName: string;
  userType: string;
  distributorName: string;
  subTotal: string;
  subTotalWithTax: string;
  taxAmount: string;
  total: string;
  totalWithTax: string;
  fullFillmentLocationId: string;
  cfaName: string;
  refOrderNumber: string;
  splitBy: string;
  createdAt: string;
  updatedAt: string;
  skucount: number;
  totalQuantity: number;
  discount: string;
  divisions: Division[];
  lines: OrderLine[];
  poFile: PoFile;
  estimatedDeliveryDate: null;
  invoiceSummary: OrderInvoiceSummary;
}

export interface Division {
  divisionId: string;
  divisionName: string;
}

export interface OrderInvoiceSummary {
  totalQty: number;
  totalAmount: string;
  invoicedItem: number;
  invoiceCount: number;
  invoices: any[];
}

export interface OrderLine {
  productVariantId?: number;
  createdAt: string;
  updatedAt: string;
  initialListPrice?: string;
  listPrice?: string;
  listPriceIncludesTax?: boolean;
  quantity?: number;
  cancelledQuantity?: number;
  minOrderQty?: number;
  erpOrderNumber?: null;
  orderId: number;
  unitPrice: string;
  unitPriceWithTax: string;
  discountedUnitPrice?: string;
  discountedUnitPriceWithTax?: string;
  proratedUnitPrice?: string;
  proratedUnitPriceWithTax?: string;
  linePrice?: string;
  linePriceWithTax?: string;
  discountedLinePrice?: string;
  discountedLinePriceWithTax?: string;
  lineTax?: string;
  divisionId?: string;
  divisionName?: string;
  headDivisionId?: string;
  headDivisonName?: null;
  proratedLinePrice?: string;
  proratedLinePriceWithTax?: string;
  proratedLineTax?: string;
  isDeleted?: boolean;
  id?: number;
  refundId?: null;
  customFields?: CustomFields;
  productVariant: OrderProduct;
  unitPriceWithTaxChangeSinceAdded?: number;
  totalLi?: number;
  discounts?: any[];
  taxLines?: TaxLine[];
  promotionIds?: any[];
  invoiceLineSummary?: InvoiceLineSummary;
  uploadedProductName?: string;
  sequence?: number;
  isMultiMappingAvailable?: boolean;
  distributorProductName?: string;
  poFileLineId: string;
  uploadedQty?: number;
}

export interface EditedOrderLine extends OrderLine {
  isEdited: boolean;
  deleted: boolean;
  newQty: number;
  moqError?: boolean;
}

export interface EditedPOLine extends POLine {
  isEdited: boolean;
  deleted: boolean;
  newQty: number;
  moqError?: boolean;
}

export interface CustomFields {
  perItemPrice: null;
  skuType: null;
}

export interface InvoiceLineSummary {
  totalQty: number;
  totalAmount: string;
  invoicedItem: number;
  invoiceLines: any[];
}

export interface OrderProduct {
  id?: number;
  sku?: string;
  translations?: Translation[];
  MOQ?: number;
  packSize?: number;
  productVariantId?: number;
}

export interface Translation {
  name: string;
}

export interface TaxLine {
  taxRate: number;
  taxAmount: string;
  taxCategory: string;
  taxCode: string;
}

export interface PoFile {
  id: string;
  poNumber: null;
  importSource: string;
}

export interface PoOrderDetailsResponse {
  divisions: PODivision[];
  lines: POLine[];
  allStatus: PODetailStatus;
  customerId: string;
  pofileId: string;
  status: string;
  skuCount: string;
  uploadedDate: string;
  importSource: string;
  poNumber: string;
  customerName: string;
  total: string;
  totalWithTax: string;
  tax: string;
  discount: string;
  discountedPrice: string;
  discountedPriceWithTax: string;
  userType: string;
  userName: string;
  companyName: string;
  orderedBy: OrderBy;
  invoiceSummary: POInvoice;
  orderState?: string;
  refOrderNumber?: string;
  showPrice: boolean;
}

export interface POLine {
  poFileLinesId?: string;
  errorMessage?: string;
  poFileLinesStatus?: string;
  createdAt?: string;
  updatedAt?: string;
  initialListPrice?: string;
  listPrice?: string;
  listPriceIncludesTax?: boolean;
  promotionId?: number;
  cancelledQuantity?: number;
  erpOrderNumber?: null | string;
  refOrderNumberL?: string;
  unitPriceWithTax?: string;
  discountedUnitPrice?: string;
  discountedUnitPriceWithTax?: string;
  proratedUnitPrice?: string;
  lineTa?: string;
  cfaId?: string;
  cfa?: string;
  proratedLineTax?: string;
  isDeleted?: boolean;
  refundId?: any;
  customFields?: {
    perItemPrice: null;
    skuType: null;
  };
  productVariant?: {
    sku?: string;
    translations?: {
      name?: string;
    }[];
  };
  unitPriceWithTaxChangeSinceAdded?: number;
  totalLi?: number;
  discounts?: never[];
  taxLines?: {
    taxRate?: string;
    taxAmount?: string;
    taxCategory?: string;
    taxCode?: string;
  }[];
  promotionIds?: number[];
  invoiceLineSummary?: {
    totalQty?: number;
    totalAmount?: string;
    invoicedItem?: number;
    invoiceLines?: never[];
  };
  uploadedQty?: number;
  roundedAmount?: string;
  POFileId?: string;
  POLineId?: string;
  distributorErpSku?: string;
  distributorProductName?: string;
  principleProductName?: string;
  sku?: string;
  status?: string;
  skuName?: string;
  description?: string;
  unitPrice?: string;
  quantity?: number;
  discount?: string;
  taxAmount?: string;
  orderLineId?: number;
  totalWithTax?: string;
  orderId?: number;
  proratedLinePriceWithTax?: string;
  proratedUnitPriceWithTax?: string;
  sequence?: string | null;
  linePrice?: string;
  linePriceWithTax?: string;
  discountedLinePrice?: string;
  discountedLinePriceWithTax?: string;
  proratedLinePrice?: string;
  divisionId?: string;
  headDivisionId?: null;
  orderedBy?: string;
  CFAId?: string;
  CFA?: null;
  divisionName?: string;
  headDivisionName?: string;
  refOrderNumber?: string;
  principalErpSku?: string;
  product?: {
    sku?: string;
    description?: string;
    MOQ?: number;
    divisionId?: string;
    name?: string;
  };
  invoices?: {
    invoicedItem: number;
    totalAmount: number;
  };
  invoice?: {
    totalItems: number;
    totalAmount: number;
  };
  MOQ?: number;
  packSize?: number;
  productVariantId?: number;
  poFileLineId?: string;
  isOrderSubmitted?: boolean;
  uploadedProductName?: string;
  moqError?: boolean;
  updatedQty?: number;
}

export interface PODivision {
  divisionId: string;
  divisionName: string;
}
export interface PODetailStatus {
  MODIFYING?: string;
  CANCELLED?: string;
  CONFIRMED?: string;
  BILLED?: string;
  PAYMENT_AUTHORIZED?: string;
  WAITING_FOR_CONFIRMATION?: string;
  APPROVED_BY_CFA?: string;
  SUBMITTED?: string;
  SUBMITTED_BY_CFA?: string;
  DISPATCHED?: string;
  REJECTED_BY_CFA?: string;
  DELIVERED?: string;
}

export interface OrderBy {
  userType: string;
  userName: string | null;
  companyName: string | null;
}

export interface POInvoice {
  totalAmount: string;
  totalQty: number;
  discount: string;
  taxAmount: string;
  totalItems: number;
  invoices: {
    totalAmount: number;
    totalQty: number;
    discount: number;
    taxAmount: number;
    invoiceId: string;
    invoiceNumber: string;
    id: string;
  }[];
}

export interface TrackPODetailsRequest {
  workspaceId: string;
  body: {
    pofileId: string;
    includeInvoice?: boolean;
    includePromotion?: boolean;
    includeTax?: boolean;
    includeInCartItemsOnly?: boolean;
    filter?: {
      divisionIds?: string[];
      status?: string[];
      invoice?: string;
      scheme?: string;
    };
    searchKey?: string;
    sortBy?: string;
    sortDirection?: string;
  };
  dispatchFilters?: boolean;
}

export interface OrderLogsRequest {
  workspaceId: string;
  orderId: number;
  action: string;
}

export interface Audit {
  date: string;
  time: string;
  updatedFields: UpdatedFields;
  timestamp: string;
  action: OrderLogsTypes;
  productName: string;
  oldProductName?: string;
  oldSku: string;
  sequence: number;
  sku: string;
  updatedBy: string;
}

interface UpdatedFields {
  quantity: number;
  oldQuantity: number;
  productDetails?: ProductDetails;
  oldProductDetails?: ProductDetails;
}

interface ProductDetails {
  name: string;
  sku: string;
}
export enum OrderLogsTypes {
  UPDATE = 'update',
  DELETE = 'delete',
  INSERT = 'insert',
  REMAPPED = 'remapped',
}

export interface OrderLogsResponse {
  orderId: number;
  orderLineId: number;
  activeQuantity: number;
  productDetails: ProductDetails;
  activeProductVariantId: number;
  sequence: number;
  Activequantity: number;
  sku: string;
  productVariantId: number;
  poFileLineId: string;
  data: OrderLogsData[];
}

export interface OrderLogsData {
  updatedFields: UpdatedFields;
  timestamp: string;
  action: string;
  updatedBy: string;
}

export interface AddItemToActiveOrderRequest {
  customerId: string;
  sellerWorkspaceId: string;
  source?: string;
  fullFillmentLocationId?: string;
  poFileId?: string;
  lines: Line[];
}

export interface Line {
  productVariantId: number;
  quantity: number;
  poFileLineId?: string;
  operator?: string;
}

export interface AddItemToActiveOrderResponse {
  orders: ActiveOrder[];
  status: string;
  statusCode: number;
  errors: any[];
}

export interface ActiveOrder {
  id: number;
  status: string;
  suggestedValue: string;
  suggestedValueWithTax: string;
  taxAmount: string;
  discount: string;
  fullFillmentLocationId: string;
  CFA: string;
  headDivisionName: null;
  headDivisionId: null;
  pofileId: string;
  importSource: string;
  orderLine: ActiveOrderLine[];
}

export interface ActiveOrderLine {
  id: number;
  sku: string;
  skuName: string;
  divisionId: string;
  description: string;
  unitPrice: string;
  productVariantId: number;
  quantity: number;
  linePrice: string;
  linePriceWithTax: string;
  discountedLinePrice: string;
  discountedLinePriceWithTax: string;
  proratedLinePrice: string;
  proratedLinePriceWithTax: string;
  suggestedValue: string;
  suggestedQuantity: number;
  changedValue: string;
  adjustments: any[];
}

export interface DeletePoFileRequest {
  workspaceId: string;
  poFileLineIds?: string[];
  poFileId: string;
  customerId: string;
  poFileImportSource?: string;
}

export interface DeletePoFileResponse {
  success: boolean;
  message: string;
}

export interface OrderCheckoutRequest {
  customerId: string;
  sellerWorkspaceId: string;
  poFileIds?: string[];
}

export interface CheckoutOrder {
  id: number;
  status: string;
  suggestedValue: string;
  suggestedValueWithTax: string;
  taxAmount: string;
  discount: string;
  fullFillmentLocationId: string;
  orderLine: ChekoutOrderLine[];
}
interface ChekoutOrderLine {
  productVariantId: number;
  quantity: number;
  productVariant: UpdatedProductVariant;
  cfaId: string;
  minOrderQty: number;
  divisionId: string;
  headDivisionId: string;
}

interface UpdatedProductVariant {
  createdAt: string;
  updatedAt: string;
  deletedAt: any;
  enabled: boolean;
  isDeleted: boolean;
  ZINS: boolean;
  sku: string;
  sortOrder: number;
  stockOnHand: number;
  stockAllocated: number;
  outOfStockThreshold: number;
  useGlobalOutOfStockThreshold: boolean;
  trackInventory: string;
  id: number;
  taxCategoryId: number;
  productId: number;
  productVariantPrices: ProductVariantPrice[];
  taxCategory: TaxCategory;
  divisionCFAProductVariants: DivisionCfaproductVariant[];
  translations: UpdatedTranslation[];
  price: number;
  priceWithTax: number;
  listPrice?: number;
  listPriceIncludesTax?: boolean;
  taxRateApplied?: UpdatedTaxRateApplied;
  currencyCode?: string;
}

interface ProductVariantPrice {
  createdAt: string;
  updatedAt: string;
  price: number;
  id: number;
  channelId: number;
}

interface TaxCategory {
  createdAt: string;
  updatedAt: string;
  name: string;
  code: string;
  isDefault: boolean;
  id: number;
}

interface DivisionCfaproductVariant {
  id: string;
  createdDate: string;
  updatedDate: string;
  divisionId: string;
  productVariantId: number;
  cfaId: string;
  isActive: boolean;
  minOrderQty: number;
  packSize: number;
}

interface UpdatedTranslation {
  name: string;
  shortDescription: string;
}

interface UpdatedTaxRateApplied {
  createdAt: string;
  updatedAt: string;
  name: string;
  enabled: boolean;
  value: number;
  id: number;
  categoryId: number;
  category: TaxCategory;
  zone: Zone;
  customerGroup: any;
}

interface Zone {
  createdAt: string;
  updatedAt: string;
  name: string;
  id: number;
}

export interface UpdateOrderByCfaResponse {
  message: string;
  orderLines: OrderLine[];
  errors: string[];
  order: OrderDetailsResponse;
}

export interface UpdateOrderByCfaRequest {
  workspaceId: string;
  orderId?: string;
  customerId: string;
  lines: UpdatedLine[];
  poFileId?: string;
}

export interface UpdatedLine {
  productVariantId?: number;
  poFileLineId?: string;
  quantity: string;
  orderLineId?: number;
}

export interface SuggestedProducts {
  companyProductCode: string;
  productName: string;
  mdmProductCode: string;
  productVariantId: number;
  pts: number;
}

export interface SuggestMappingRequest {
  workspaceId: string;
  poFileLineId: string;
  customerId: string;
}

export interface ProductMappingRequest {
  inviteId: string;
  workspaceId: string;
  POLines: POLine[];
}

export interface ProductMappingResponse {
  records: MappingRecord[];
  statusCode: number;
  message: string;
}

export interface MappingRecord {
  distributorErpSku: string;
  principalErpSku: string;
  distributorProductName: string;
  productVariantId: number;
  unitQuantity: number;
  isMapped: boolean;
  mappedBy: string;
  manualMappingSync: boolean;
  manualMappingResponse: string;
  status: string;
  packing: string;
}
