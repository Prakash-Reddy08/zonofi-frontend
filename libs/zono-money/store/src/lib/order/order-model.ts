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
  id: number;
  sku: string;
  translations: Translation[];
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
  lines: POLines[];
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
}

export interface POLines {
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
  promotionIds?: never[];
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
