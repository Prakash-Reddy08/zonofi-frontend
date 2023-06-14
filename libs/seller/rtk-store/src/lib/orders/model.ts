/* eslint-disable @typescript-eslint/no-empty-interface */
export interface CreateOrderResponse {
  id: number;
  documentDate: string;
  status: string;
  orderConfirmationETA: string;
  subTotal: string;
  subTotalWithTax: string;
  total: string;
  totalWithTax: string;
  createdAt: string;
  updatedAt: string;
  orderMetaData: OrderMetaData;
  orderHistory: any[];
  orderLine: OrderLine[];
  totalQuantity: number;
  facets: any[];
  fullFillmentLocationId?: string;
  discount?: number;
  tax?: number;
  subTotalWithTaxAmount: number;
  taxAmount: number;
}

export interface PrincipalWorkspaceDetails {
  sellerId: string;
  customerId: string;
  type?: string;
  inviteId: string;
  id: string;
}

export interface CreateOrderRequest {
  documentDate: string;
  customerId?: string;
  status: string;
  orderMetaData?: OrderMetaData;
  orderLine?: any[];
  sellerWorkspaceId?: string;
  fullFillmentLocationId?: string;
  customerWorkspaceId?: string;
}
export interface ActiveOrder {
  orders: Order[];
  summary: ActiveOrderSummary;
  status: string;
  statusCode: number;
}

export interface Order {
  id: number;
  status: string;
  suggestedValue: number;
  suggestedValueWithTax: number;
  taxAmount: string;
  discount: string;
  fullFillmentLocationId: string;
  orderLine: OrderLine[];
  createdAt?: string;
}

export interface OrderLine {
  id: number;
  sku: string;
  skuName: string;
  description: string;
  unitPrice: number;
  productVariantId: number;
  quantity: number;
  linePrice: number;
  linePriceWithTax: number;
  discountedLinePrice: number;
  discountedLinePriceWithTax: number;
  proratedLinePrice: number;
  proratedLinePriceWithTax: number;
  suggestedValue: number;
  suggestedQuantity: number;
  changedValue: number;
}

export interface ActiveOrderSummary {
  totalOrder: number;
  totalOrderLineCount: number;
  totalSubTotal: number;
  totalSubTotalWithTaxAmount: number;
  totalDiscount: number;
  totalTaxAmount: number;
}

export interface ShippingAddress {}

export interface BillingAddress {}

// export interface OrderLine {
//   createdAt: string;
//   updatedAt: string;
//   initialListPrice: any;
//   listPrice: number;
//   listPriceIncludesTax: boolean;
//   quantity: number;
//   cancelledQuantity: number;
//   orderId: number;
//   unitPrice: string;
//   unitPriceWithTax: string;
//   discountedUnitPrice: string;
//   discountedUnitPriceWithTax: string;
//   proratedUnitPrice: string;
//   proratedUnitPriceWithTax: number;
//   linePrice: string;
//   linePriceWithTax: string;
//   discountedLinePrice: string;
//   discountedLinePriceWithTax: string;
//   lineTax: string;
//   proratedLinePrice: string;
//   proratedLinePriceWithTax: string;
//   proratedLineTax: string;
//   isDeleted: boolean;
//   id: number;
//   refundId: any;
//   customFields: CustomFieldDetails;
//   productVariant: ProductVariant;
//   items: any[];
//   orderLineToTaxRates: any[];
//   unitPriceWithTaxChangeSinceAdded: number;
//   totalLi: number;
//   discounts: any[];
// }

export interface CustomFieldDetails {
  perItemPrice: any;
  skuType: any;
}

export interface ProductVariant {
  createdAt: string;
  updatedAt: string;
  deletedAt: any;
  enabled: boolean;
  isDeleted: boolean;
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
  translations: Translation[];
  product: ProductDetails;
  price: number;
  priceWithTax: number;
}

export interface ProductDetails {
  createdAt: string;
  updatedAt: string;
  deletedAt: any;
  parentSku: string;
  enabled: boolean;
  id: number;
}

export interface CustomerDetails {
  createdAt: string;
  updatedAt: string;
  deletedAt: any;
  title: any;
  firstName: string;
  lastName: string;
  customerWorkspaceId: string;
  phoneNumber: string;
  emailAddress: string;
  id: number;
  customerChannels: CustomerChannel[];
}

export interface CustomerChannel {
  id: string;
  createdDate: any;
  updatedDate: any;
  inviteId: string;
}

export interface OrderToTaxRates {
  id: string;
  createdDate: string;
  updatedDate: string;
  updatedByUserId: string;
  orderId: number;
  taxLines: any[];
  total_tax_amount: number;
}

export interface addItemsToOrderResponse {
  createdAt: string;
  updatedAt: string;
  initialListPrice: any;
  listPrice: number;
  listPriceIncludesTax: boolean;
  adjustments: any[];
  taxLines: any[];
  quantity: number;
  cancelledQuantity: number;
  id: number;
  productVariant: ProductVariant;
  unitPrice: number;
  unitPriceWithTax: number;
  unitPriceChangeSinceAdded: number;
  unitPriceWithTaxChangeSinceAdded: number;
  discountedUnitPrice: number;
  discountedUnitPriceWithTax: number;
  proratedUnitPrice: number;
  proratedUnitPriceWithTax: number;
  taxRate: number;
  linePrice: number;
  linePriceWithTax: number;
  discountedLinePrice: number;
  discountedLinePriceWithTax: number;
  discounts: any[];
  lineTax: number;
  proratedLinePrice: number;
  proratedLinePriceWithTax: number;
  proratedLineTax: number;
  orderLine?: OrderLine;
}

export interface FulfillmentLocationResponse {
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  locations: FulfillmentLocation[];
}

export interface FulfillmentLocation {
  id: string;
  supplierName?: string;
  fulfillmentLocationCode?: string;
  isDefault: boolean;
}

export interface ProductVariant {
  createdAt: string;
  updatedAt: string;
  deletedAt: any;
  enabled: boolean;
  sku: string;
  stockOnHand: number;
  stockAllocated: number;
  outOfStockThreshold: number;
  useGlobalOutOfStockThreshold: boolean;
  trackInventory: string;
  id: number;
  productId: number;
  productVariantPrices: ProductVariantPrice[];
  taxCategory: TaxCategory;
  translations: Translation[];
  price: number;
  priceWithTax: number;
  listPrice: number;
  listPriceIncludesTax: boolean;
  taxRateApplied: TaxRateApplied;
  currencyCode: string;
  languageCode: string;
  name: string;
}

export interface ProductVariantPrice {
  createdAt: string;
  updatedAt: string;
  price: number;
  id: number;
  channelId: number;
}

export interface TaxCategory {
  createdAt: string;
  updatedAt: string;
  name: string;
  isDefault: boolean;
  id: number;
}

export interface Translation {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  shortName?: string;
  shortDescription?: string;
  name: string;
  id: number;
}

export interface TaxRateApplied {
  value: number;
  enabled: boolean;
  name: string;
  id: string;
}

export interface addItemsToOrderRequest {
  orderId: string;
  lines: addProductsToOrderData[];
}

export interface addProductsToOrderData {
  productVariantId: number;
  quantity: number;
}

export interface updateFulfilmentRequest {
  documentDate: string;
  customerId?: string;
  status: string;
  fullFillmentLocationId: string;
  orderMetaData: OrderMetaData;
  orderLine: any[];
}

export interface getOrderDetailsRequest {
  orderId: string;
  workspaceId: string;
}

export interface ListOrderResponse {
  order: OrderData[];
  status: Status;
  facets: Facet[];
  totalRecords: number;
  startRecord: number;
  endRecord: number;
  totalOrders?: string;
  totalOrderValue?: string;
  totalAmountSaved?: string;
}

export interface OrderData {
  id: number;
  documentDate: string;
  customerId: string;
  status: string;
  orderConfirmationETA: string;
  subTotal: string;
  subTotalWithTax: string;
  total: string;
  totalWithTax: string;
  orderMetaData: OrderMetaData;
  // orderHistory: OrderHistory[];
  orderLine: OrderLine[];
  totalQuantity: number;
}

export interface OrderMetaData {
  id?: string;
  orderId?: string;
  suggestedOrderNumber: string;
  refOrderNumber?: string;
  erpOrderNumber: string;
  erpOrderDate: string;
  generationType: string;
  isEditEventTriggered?: boolean;
  editedByUserId?: string;
  createdDate?: string;
  updatedDate?: string;
  eventTimestamp?: string;
}

// export interface OrderHistory {
//   id: string;
//   orderId: number;
//   status: string;
//   createdDate: string;
//   subTotal: string;
//   subTotalWithTax: string;
//   total: string;
//   totalWithTax: string;
// }

export interface OrderLineMetaData {
  id: string;
  orderLinesId: number;
  uom?: string;
  uomConversion: number;
  suggestedUomConversion: number;
  skuType: string;
  billingRefNumber: string;
  billingDate: string;
  allocationType: string;
  offerQtyMultiplier?: number;
  schemeBaseQty?: number;
  schemeMultiplierQty?: number;
  schemeStartDate: any;
  schemeEndDate: any;
  createdDate: string;
  updatedDate: string;
}

export interface Status {
  MODIFYING: string;
  CANCELLED: string;
  CONFIRMED: string;
  BILLED: string;
  PAYMENT_AUTHORIZED: string;
  WAITING_FOR_CONFIRMATION: string;
}

export interface Facet {
  facetName: string;
  facetValues: FacetValue[];
}

export interface FacetValue {
  facetValueCode: string;
  facetValue: string;
  facetName: string;
  products: number;
}

export interface ListOrderRequest {
  sellerWorkspaceId: string;
  customerWorksapceId: string;
  transactionType: string;
  pageNo?: number;
  pageSize?: number;
  sortBy: string;
  sortDirection: string;
  startDate: string;
  endDate: string;
  filter?: string;
  searchKeyword?: string;
  includeSummary?: boolean;
}

export interface CustomerMetadataRequest {
  customerId: string;
  metricDate: string;
}

export interface CustomerMetadataResponse {
  id: string;
  metricDate: string;
  customerId: string;
  outStandingDate: string;
  outStandingAmount: number;
  customerCode: string;
  suggestedOrderTriggered: boolean;
  orderPDT: null;
  createdDate: string;
  updatedDate: string;
}

export interface getProductsDetailsRequest {
  productVariantIds: number[];
}

export interface getProductsDetailsResponse {
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  enabled: boolean;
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
  options: any[];
  facetValues: any[];
  taxCategory: TaxCategory;
  assets: any[];
  featuredAsset: null;
  productVariantAttribute: ProductVariantAttribute;
  productVariantPrices: ProductVariantPrice[];
  translations: Translation[];
  price: number;
  priceWithTax: number;
  listPrice: number;
  listPriceIncludesTax: boolean;
  taxRateApplied?: any;
  currencyCode: string;
  languageCode: string;
  name: string;
  shortName: string;
  shortDescription: string;
}

interface ProductVariantAttribute {
  id: string;
  createdDate: string;
  updatedDate: string;
  productVariantId: string;
  ean: string;
  erpId: string;
  vairantCode: string;
  saleUOM: string;
  hsnCode: string;
  baseUom: null;
  warrentyInformation: string;
  condition: string;
  packSize: number;
  minOrderQty: number;
  maxOrderQty: number;
  qtyMultiplier: number;
}

export interface LatestOrderDetailsRequest {
  sellerWorkspaceId: string;
  customerId: string;
  requestedTotalItems: number;
}

export interface LatestOrderDetailsData {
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
  isEditEventTriggered?: null;
  editedByUserId?: null;
  eventTimestamp: string;
  orderHistory?: null[] | null;
  lineCount: LineCount;
  lineCountBySkuType?: LineCountBySkuTypeEntity[] | null;
  getBilledOrderLineCountByNumber?: null[] | null;
}
export interface LineCount {
  edited: number;
  opted: number;
  total: number;
}
export interface LineCountBySkuTypeEntity {
  skuTypeLabel?: null;
  totalLines: number;
  linesOpted: number;
}

export type LatestOrderDetailsResponse = Array<LatestOrderDetailsData>;

export interface OrderLineItem {
  id: number;
  sku: string;
  skuName: string;
  facets: any[];
  quantity: number;
  unitPrice: string;
  linePrice: string;
  linePriceWithTax: number;
  discountedLinePrice: number;
  discountedLinePriceWithTax: number;
  proratedUnitPriceWithTax: number;
  uom: string;
  orderLineMetaData: OrderLineMetaData;
  orderLineHistory: any[];
  productVariantAttribute: any;
  productVariantId: string;
  discount?: number;
  description?: string;
}

export interface Facet {
  facetName: string;
  facetValue: string;
  facetValueCode: string;
}

export interface Facet2 {
  facetName: string;
  facetValues: FacetValue[];
}

export interface FacetValue {
  facetValue: string;
  facetValueCode: string;
  product: number;
}
export interface AddItemToActiveOrderRequest {
  customerId: string;
  sellerWorkspaceId: string;
  fullFillmentLocationId?: string;
  lines: Line[];
}

export interface Line {
  productVariantId: number;
  quantity: number | string;
  poFileLineId?: string;
}

export interface AddItemToActiveOrderResponse {
  orders: Order[];
  status: string;
  statusCode: number;
  errors?: Error[];
  message?: string;
}

export interface Error {
  msg: string;
  productVariantId: string;
}

export interface UploadOrderFileRequest {
  customerId: string
  importSource: string
  parserType: string
  mock: boolean
}

export interface UploadOrderFileResponse {
  id: string
  createdDate: string
  updatedDate: string
  distributorErpSku: string
  principalErpSku: any
  distributorProductName: string
  errorMessage: any
  sequence: number
  isMapped: boolean
  isLocked: boolean
  mappedBy: string
  status: any
  manualMappingSync: boolean
  manualMappingResponse: string
  orderLineId: any
  poFileId: string
  productVariantId: any
  boxQuantity: number
  caseQuantity: number
  unitQuantity: number
  packing: string
  freeQty: number
  distributorProductCode: any
  isDivisionCFAMappingNotExist: any
  divisionCode: any
  cfaCode: any
  boxPacking: any
  casePacking: any
  mrp: any
  ptr: any
  pts: any
  composition: any
  hsnCode: any
  category: any
  locked: any
  divisionName: any
  gstClassification: any
  conversionQty: any
  isNew: boolean
  isSpecial: boolean
  isTaxExempted: boolean
  currentStock: any
  currentStockDate: any
}