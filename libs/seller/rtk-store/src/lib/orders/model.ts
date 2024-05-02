/* eslint-disable @typescript-eslint/no-empty-interface */
export interface CreateOrderResponse {
  id: number;
  documentDate: string;
  status: string;
  cfaName: string;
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
  skucount?: number;
  createdBy?: string;
  createdByName?: string;
  totalQuantity: number;
  fullFillmentLocationId?: string;
  discount?: number;
  tax?: number;
  subTotalWithTaxAmount: number;
  taxAmount: number;
  lines: LineData[];
  poFile: OrderDetailPoFile;
  facets: Facet3[];
  estimatedDeliveryDate: any;
  invoice: Invoice3;
  divisions?: any;
  userType?: OrderedUserType;
  refOrderNumber?: string;
  invoiceSummary: OrderInvoiceSummary;
  customerName?: string;
}

export interface LedgerDetailsResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  sellerWorkspaceId: string;
  buyerWorkspaceId: string;
  inviteId: string;
  paymentDate: string;
  amountPaid: number;
  allocatedAmount: number;
  currencyCode: string;
  status: string;
  subStatus?: string;
  paymentType: string;
  paymentMode: string;
  paymentProvider?: string;
  proofOfPayment?: string;
  approvedBy?: string;
  createdBy?: string;
  paymentRefCode: string;
  instrumentNumber?: string;
  instrumentDate?: string;
  bankName?: string;
  bankAccountNumber: string;
  bankReference?: string;
  channel?: string;
  cardNumber?: string;
  cardNetwork?: string;
  cardType?: string;
  bankCode?: string;
  upiId?: string;
  narration?: string;
  erpOrderNumber?: string;
  source: string;
  isAllocated: boolean;
  teamMemberId?: string;
  cfaId?: string;
  divisionId?: string;
  clearingDate?: string;
  paymentInvoiceMap: PaymentInvoiceMap[];
  paymentSettleMent?: string;
  statusCode: number;
  responseStatus: string;
}

export interface PaymentInvoiceMap {
  id: string;
  createdDate: string;
  updatedDate: string;
  amountCleared: number;
  invoiceId: string;
  paymentTransactionId: string;
  invoice: InvoiceMap;
}

export interface InvoiceMap {
  id: string;
  createdDate: string;
  updatedDate: string;
  referenceInvoiceNumber: string;
  supTyp: string;
  invoiceDate: string;
  dueDate: string;
  invoiceAmount: number;
  paidAmount: number;
  irn: string;
  customerName: string;
  docType: string;
  gstin: any;
  docNumber: string;
  status: string;
  invoiceStatus: string;
  narration: any;
  workspaceId: string;
  inviteId: string;
  linkedWorkspacesId: string;
}

export interface OrderInvoiceSummary {
  totalQty: number;
  totalAmount: string;
  invoicedItem: number;
  invoices: OrderInvoice[];
}

export interface OrderInvoice {
  id?: string;
  totalQty?: number;
  totalAmount?: string | number;
  invoiceNumber: string;
  invoiceId: string;
  discount?: string | number;
  taxAmount?: string | number;
}

export enum OrderedUserType {
  CUSTOMER = 'C',
  CFA = 'CFA',
  SALES = 'Sales',
}

export interface Facet3 {
  facetName: string;
  facetValues: FacetValue2[];
}

export interface FacetValue2 {
  facetValue: string;
  facetValueCode: string;
  product: number;
}
export interface PrincipalWorkspaceDetails {
  sellerId: string;
  customerId: string;
  type?: string;
  inviteId: string;
  id: string;
  isCfa: boolean;
  spaceName?: string;
}

export interface CreateOrderRequest {
  orderId?: number;
  status: string;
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
  pofileId: string;
  fullFillmentLocationId: string;
  CFA: string;
  divisionId: string;
  orderLine: OrderLine[];
  createdAt?: string;
  headDivisionName: string;
  headDivisionId?: string;
  importSource: string;
}

export interface OrderLine {
  id: number;
  sku: string;
  skuName: string;
  description: string;
  unitPrice: number;
  productVariantId: number;
  quantity: number;
  divisionName: string;
  divisionId: string;
  linePrice: number;
  linePriceWithTax: number;
  discountedLinePrice: number;
  discountedLinePriceWithTax: number;
  proratedLinePrice: number;
  proratedLinePriceWithTax: number;
  suggestedValue: number;
  suggestedQuantity: number;
  changedValue: number;
  lineTax: string;
  uom: string;
  orderLineHistory: any[];
  productVariantAttribute: any;
  facets: Facet2[];
  discountedUnitPriceWithTax: string;
  proratedUnitPriceWithTax: string;
  adjustments: {
    lineDiscount: number;
    promotionCode: string;
    promotionId: number;
  }[];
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
  fulfillments: Fulfillments[];
}

export interface Fulfillments {
  cfaIds: string;
  cfaName: string;
}

export interface FulfillmentLocation {
  id: string;
  createdDate: string;
  updatedDate: string;
  fulfillmentLocationCode: string;
  physicalAddress: PhysicalAddressData;
  supplierName: string;
  fulfillmentAddress: string;
  GSTNumber: string;
  businessPan: string;
  postalCode: string;
  isActive: boolean;
  workspaceId: string;
  stateId: string;
  country: string;
  cityId: any;
  phone: any;
  email: any;
  state: StateData;
}

export interface PhysicalAddressData {}

export interface StateData {
  id: string;
  createdDate?: string;
  updatedDate: string;
  name: string;
  stateCode: string;
  isoCode: any;
  gstStateCode: string;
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
  stock: number;
  packSize: number;
  PTR?: number;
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
  status: Status[];
  facets: Facet[];
  totalRecords: number;
  startRecord: number;
  endRecord: number;
  totalOrders?: string;
  totalOrderValue?: string;
  totalAmountSaved?: string;
  fulfillmentLocations: FulfillmentLocation[];
  divisions: DivisionSummary[];
  fulfillments: Fulfillments[];
  customers: CFACustomers[];
  invoicedTotalAmount?: string;
  invoicedTotalQuantity?: string;
}

export interface DivisionSummary {
  divisionId: string;
  divisionName: string;
}
export interface CFACustomers {
  customerId?: string;
  customerName?: string;
}
export interface OrderData {
  erpOrderNumber: number;
  id: number;
  documentDate: string;
  customerId?: string;
  customerName?: string;
  status: string;
  orderConfirmationETA: string;
  subTotal: string;
  subTotalWithTax: string;
  total: string;
  totalWithTax: string;
  orderMetaData: OrderMetaData;
  orderLine: OrderLine[];
  totalQuantity: number;
  subTotalWithTaxAmount: string;
  taxAmount: string;
  fullFillmentLocationId: string;
  createdAt: string;
  updatedAt: string;
  lines: LineData[];
  poFile: OrderDetailPoFile;
  orderHistory: any[];
  discount: string;
  estimatedDeliveryDate: any;
  invoice: Invoice3;
  isSpecial?: boolean;
  createdBy: null;
  skucount: number;
  divisionIds: null[];
  divisionNames: null[];
  customer?: {
    customerId?: string;
    customerName?: string;
  };
  invoiceSummary: InvoiceRootSummary;
  userType?: string;
}

export interface LineData {
  createdAt: string;
  updatedAt: string;
  initialListPrice: any;
  listPrice: number;
  listPriceIncludesTax: boolean;
  quantity: number;
  cancelledQuantity: number;
  taxLines?: TaxRates[];
  sequence: any;
  subOrderNumber?: string;
  erpOrderNumber: any;
  orderId: number;
  unitPrice: string;
  unitPriceWithTax: string;
  discountedUnitPrice: string;
  discountedUnitPriceWithTax: string;
  proratedUnitPrice: string;
  proratedUnitPriceWithTax: string;
  linePrice: string;
  linePriceWithTax: string;
  discountedLinePrice: string;
  discountedLinePriceWithTax: string;
  lineTax: string;
  proratedLinePrice: string;
  proratedLinePriceWithTax: string;
  proratedLineTax: string;
  isDeleted: boolean;
  id: number;
  refundId: any;
  customFields: CustomFieldsDataList;
  productVariant: ProductVariant;
  orderLineToTaxRates: OrderLineToTaxRate[];
  unitPriceWithTaxChangeSinceAdded: number;
  totalLi: number;
  discounts: any[];
  invoice: InvoiceData;
  promotionIds?: string[];
  orderLineMetaData?: {
    cfa?: string;
    divisionName: string;
    headDivisonName: string;
  };
  divisionName: string;
  divisionId: string;
  refOrderNumber: string;
  invoiceLineSummary: invoiceLineSummary;
  selected?: boolean;
  name?: string;
  minOrderQty?: string;
  uploadedProductName?: string;
}

export interface invoiceLineSummary {
  totalQty: number;
  totalAmount: string;
  invoicedItem: number;
  invoiceLines: IOrderInvoiceLines[];
}
export interface IOrderInvoiceSummary {
  totalQty: number;
  totalAmount: string;
  invoicedItem: number;
  invoices: IOrderInvoices[];
}

export interface IOrderInvoiceLines {
  id: string;
  invoiceNumber: string;
  amount: string;
  qty: number;
}

export interface IOrderInvoices {
  id: string;
  totalQty: number;
  totalAmount: string;
  invoiceNumber: string;
  discount: string;
  taxAmount: string;
  invoiceId?: string;
}

export interface InvoiceRootSummary {
  totalQty: number;
  totalAmount: string;
  invoicedItem: number;
  invoices: OrderInvoice[];
  invoiceLines: any[];
}

export interface TaxRates {
  taxRate: string;
  taxAmount: string;
  taxCategory: string;
  taxCode: string;
}

export interface CustomFieldsDataList {
  perItemPrice: any;
  skuType: any;
}

export interface OrderLineToTaxRate {
  tax_amount: string;
}
export interface InvoiceData {
  totalQty: number;
  totalAmount: number;
  invoices?: OrderInvoice[];
}

export interface Invoice2 {
  id: string;
  invoiceNumber: string;
  amount: number;
  qty: number;
}

export interface OrderDetailPoFile {
  id: string;
  poNumber: string;
  importSource: string;
}

export interface Invoice3 {
  totalQty: number;
  totalAmount: number;
  invoicedItem: number;
  invoices: Invoice4[];
  invoiceLines: Invoice4[];
}
export interface Invoice4 {
  id: string;
  invoiceNumber: string;
  amount: number;
  qty: number;
}
export interface OrderMetaData {
  id?: string;
  orderId?: string;
  suggestedOrderNumber?: string;
  refOrderNumber?: string;
  erpOrderNumber?: string;
  erpOrderDate?: string;
  generationType?: string;
  isEditEventTriggered?: boolean;
  editedByUserId?: string;
  createdDate?: string;
  updatedDate?: string;
  eventTimestamp?: string;
  divisionName?: string;
  headDivisionName?: string;
  cfa?: string;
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
  status: string;
}

export interface Facet {
  facetName: string;
  facetValues: FacetValue[];
  facetValueCode: string;
}

export interface FacetValue {
  facetValueCode: string;
  facetValue: string;
  facetName: string;
  products: number;
}

export interface ListOrderRequest {
  params: {
    workspaceId: string;
    customerWorkspaceId: string;
    sellerWorkspaceId: string;
  };
  body: {
    workspaceId: string;
    customerId: string;
    pageNo?: number;
    skip?: number;
    pageSize?: number;
    sortBy: string;
    sortDirection: string;
    startDate: string;
    endDate: string;
    includeSummary?: boolean;
    filterModel?: OrdersFilterModel;
    searchKeyword?: string;
    includeProductInfo?: boolean;
    includeInvoice?: boolean;
    includeOrderHistory?: boolean;
    includeOrderLineHistory?: boolean;
    includeCFA?: boolean;
    includeDivision?: boolean;
    includeStatus?: boolean;
  };
  dispatchFilters?: boolean;
}

export interface OrdersFilterModel {
  headDivisionIds?: string[];
  cfaIds?: string[];
  status?: string[];
}
export interface PoListOrderRequest {
  customerId: string;
  pageNo?: number;
  pageSize?: number;
  sortBy?: string;
  sortDirection?: string;
  includeActiveOrders?: boolean;
  includeInvoice?: boolean;
  includeInvoiceLines?: boolean;
  includeOrderInvoices?: boolean;
  includeSummary?: boolean;
  searchKey?: string;
  orderState?: string[];
  filterParams?: string[];
  startDate?: string;
  endDate?: string;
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
  workspaceId: string;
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
  facetValueCode: string;
}

export interface FacetValue {
  facetValue: string;
  facetValueCode: string;
  product: number;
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
  operator: string;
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
  customerId: string;
  importSource: string;
  parserType: string;
  mock?: boolean;
}

export interface UploadOrderFileResponse {
  sequence: number;
  poFileId: string;
  distributorErpSku: string;
  boxQuantity: number;
  caseQuantity: number;
  unitQuantity: number;
  packing: string;
  freeQty: number;
  isDivisionCFAMappingNotExist: null;
  distributorProductName: string;
  principalProductName: string;
  isMapped: boolean;
  manualMappingSync: boolean;
  mappedBy: string;
  manualMappingResponse: string;
  status: string;
  principalErpSku: null | string;
  errorMessage?: string;
  distributorProductCode: null;
  divisionCode: null | string;
  cfaCode: null | string;
  boxPacking: null | string;
  casePacking: null | string;
  mrp: null;
  ptr: number | null;
  pts: number | null;
  composition: null | string;
  hsnCode: null | string;
  category: null | string;
  locked: null | string;
  divisionName: null | string;
  gstClassification: null | string;
  conversionQty: null;
  currentStock: number | null | string;
  currentStockDate: null | string;
  id: string;
  createdDate: string;
  updatedDate: string;
  isLocked: boolean;
  isNew: boolean;
  isSpecial: boolean;
  isTaxExempted: boolean;
  productVariantId?: number;
  minQty?: number;
}
export interface PoListOrderResponse {
  files: PoFile[];
  summary: PoSummary;
  status: string;
  statusCode: number;
  poFileCount: number;
  totalRecords: number;
  startRecord: number;
  endRecord: number;
}

export interface PoFile {
  id: string;
  number: string;
  uploadedDate: string;
  skuCount: number;
  totalItemsCount: number;
  importSource: string;
  subTotal: string;
  subTotalWithTax: string;
  taxAmount: string;
  discount: string;
  total: string;
  totalWithTax: string;
  proratedPrice: string;
  proratedPriceWithTax: number;
  status: string;
  invoice?: InvoiceData;
  lines: POLineData[];
  orderState?: string;
  createdBy?: string;
  freshdeskTicketId?: number | null;
  mappedLineCount?: number;
}

export interface InvoiceData {
  skuCount?: number;
  totalQty: number;
  totalAmount: number;
  totalDiscount?: number;
  totalAfterDiscount?: number;
  taxAmount?: number;
  totalWithTax?: number;
  totalItems: number;
  invoices?: OrderInvoice[];
}

export interface POLineData {
  id: string;
  divisionName: string;
  proratedLinePrice: string;
  proratedLinePriceWithTax: string;
  status: string;
  orderLineId: number;
  productVariantId: number;
  linePrice: string;
  linePriceWithTax: string;
  discountedLinePrice: string;
  discountedLinePriceWithTax: string;
  unitPrice: number;
  CFA: string;
  quantity: number;
  divisionId: string;
  orderId: number;
  product?: PoProduct;
  promotionId: number;
  headDivisionId?: string;
  headDivisionName?: string;
  refOrderNumber: string;
  CFAId: string;
  modeOfOrder: string;
  schemeType: string;
  discountedUnitPrice: number;
  taxCategory?: string;
  errorMessage?: string;
  poFileId?: string;
}

export interface PoProduct {
  sku: string | number;
  MOQ?: number;
  description?: string;
  name: string;
  packSize?: number;
  productVariantId?: number;
}

export interface PoSummary {
  totalSKUCount: number;
  totalOrderValue: number;
  totalDiscount: number;
  totalTax: number;
  grossOrderNumber: number;
  grossOrderValue: number;
  totalItemsCount: number;
  divisions: { id: string; name: string }[];
  cfas: { cfaName: string; fullFillmentLocationId: string }[];
  orderStates: string;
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
  orderLine: OrderLine[];
}

export interface POLines {
  poFileLineId?: string;
  errorMessage?: string;
  poFileLinesStatus?: string;
  createdAt?: string;
  updatedAt?: string;
  initialListPrice?: string;
  listPrice?: string;
  listPriceIncludesTax?: boolean;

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
}

export interface ManualProductMappingRequest {
  workspaceId: string;
  POLines: [POLines];
}

export interface ManualProductMappingResponse {
  records: MappingResponseRecord[];
  statusCode: number;
  message: string;
}

export interface MappingResponseRecord {
  distributorErpSku: string;
  distributorProductName: string;
  productVariantId: number;
  isMapped: boolean;
  mappedBy: string;
  manualMappingSync: boolean;
  manualMappingResponse: string;
  status: string;
}

export interface PoOrderDetailsRequest {
  pofileId: string;
  includeInvoice: boolean;
  includePromotion: boolean;
  includeTax: boolean;
  workspaceId: string;
}

export interface PoOrderDetailsResponse {
  divisions: PODivision[];
  lines: POLines[];
  allStatus: PODetailStatus;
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
  invoices: OrderInvoice[];
}

export interface MappingData {
  id: string;
  distributorErpSku: string;
  principalErpSku?: string;
  principalProductName?: string;
  distributorProductName: string;
  isMapped?: boolean;
  poFileId: string;
  productVariantId?: number;
  unitQuantity?: number;
  freeQty?: number;
  pts: number;
  currentStock: number | string;
  minQty?: number;
  source?: string;
  mappingErrorMessage?: string;
}

export interface DeletePoFileRequest {
  workspaceId: string;
  poFileLineIds?: string[];
  poFileId: string;
  customerId: string;
}

export interface DeletePoFileResponse {
  success: boolean;
  message: string;
}

export interface CartPOFileDisplayData {
  poFileLineId: string;
  importSource: string;
  productId: number;
  orderLineId: number;
  skuCode: {
    title: string | number;
    image: null;
    isHyperLink: boolean;
    navigate: () => void;
  };
  productTitle: JSX.Element[];
  division: JSX.Element | string;
  pts: string;
  tax: string;
  savings: string;
  total: string;
  moq: number;
  quantity: number;
  action: JSX.Element;
}

export interface DownloadOrderInvoiceRequest {
  invoiceIds: string[];
  downloadType: string;
  downloadFormat: string;
  startDate: string;
  endDate: string;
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

export interface DownloadOrderRequest {
  workspaceId: string;
  orderId: number;
  downloadContentType: string;
}

export interface DeleteLinesRequest {
  customerId: string;
  sellerWorkspaceId: string;
  lines: DeletedLine[];
  poFileId?: string;
}

export interface DeletedLine {
  orderId: number;
  orderLineId: number;
}

export interface CartSummary {
  totalFreeQuantity: number;
  totalSKUCount: number;
  grossOrderValue: number;
  totalDiscount: number;
  totalTax: number;
  totalItemsCount: number;
  totalOrderValue: number;
  grossOrderNumber: number;
}

export interface OrderFilterRequest {
  workspaceId: string;
  customerId: string;
  includeSummary?: boolean;
  includeInvoice?: boolean;
  includeProductInfo?: boolean;
  includeCustomer?: boolean;
  includeStatus?: boolean;
  includeCFA?: boolean;
  includeDivision?: boolean;
  startDate: string;
  endDate: string;
}

export interface OrderFilterResponse {
  status: {
    status: string;
  }[];
  headDivisions: {
    headDivisionId: string;
    headDivisionName: string;
  }[];
  fulfillments: {
    cfaIds: string;
    cfaName: string;
  }[];
  customers: {
    customerId: string;
    customerName: string;
  }[];
}
export interface OrderSchemeSummaryRepsonse {
  workSpaceId: string;
  code: string;
  channelId: number;
  schemeCount: number;
  totalOrders: string;
  pendingDeliveryOrders: string;
}

export interface OrderSchemeSummaryRequest {
  workspaceId: string;
  customerId: string;
  body: { customerWorkspaceId: string; sellerWorkspaceId: string };
}

export enum OrderStatusEnumVal {
  SubmittedByCustomer = 'Submitted',
  Approved = 'Acknowledged by CFA',
  WaitingForCNF = 'Waiting For CNF',
}
