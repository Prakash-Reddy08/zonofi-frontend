export interface Products {
  total: number;
  startRecord: number;
  endRecord: number;
  products: Product[];
  facets: Facets[];
  totalActive?: number;
  totalInactive?: number;
  totalUnderPromotions?: number;
  divisionSummary: Divisions[];
  cfaSummary: CfaSummary[];
  status?: string;
  statusCode?: number;
  input?: Input;
}

export interface CfaSummary {
  id: string;
  createdDate: any;
  updatedDate?: string;
  fulfillmentLocationCode: string;
  physicalAddress: any;
  supplierName: string;
  fulfillmentAddress: any;
  GSTNumber: string;
  businessPan: any;
  postalCode: any;
  isActive: boolean;
  workspaceId: string;
  stateId: any;
  country: any;
  cityId: any;
  phone: any;
  email: any;
  state: any;
}

export interface Facets {
  createdAt: string;
  updatedAt: string;
  isPrivate?: boolean;
  code?: string;
  id: number;
  values: Value[];
  name: string;
  facetCode?: string;
}

export interface Value {
  createdAt: string;
  updatedAt: string;
  code: string;
  id: number;
  productVariantsCount: number;
  name: string;
  facetValue?: string;
  facetValueCode?: string;
}

export interface Product {
  parentSku: string;
  enabled: boolean;
  id: number;
  productVariants: ProductVariants[];
  productAsset?: any;
  source?: string;
  preview?: string;
  channelId: number;
  workspaceId?: string;
}

export interface ProductSKUsRequest {
  skuCodes?: string[];
  productVariantIds?: number[];
  includeDivisions?: boolean;
  includeCFAs?: boolean;
  includeCollections?: boolean;
}

export interface ProductLine {
  createdAt: string;
  updatedAt: string;
  initialListPrice: string;
  listPrice: string;
  listPriceIncludesTax: boolean;
  quantity: number;
  cancelledQuantity: number;
  minOrderQty: number;
  erpOrderNumber?: any;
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
  divisionId: string;
  divisionName: string;
  headDivisionId: string;
  headDivisonName?: any;
  proratedLinePrice: string;
  proratedLinePriceWithTax: string;
  proratedLineTax: string;
  isDeleted: boolean;
  id: number;
  refundId?: any;
  customFields: CustomFields;
  productVariant: ProductVariant;
  unitPriceWithTaxChangeSinceAdded: number;
  totalLi: number;
  discounts: any[];
  taxLines: TaxLine[];
  promotionIds: any[];
  invoiceLineSummary: InvoiceLineSummary;
  selected?: boolean | string;
}
interface InvoiceLineSummary {
  totalQty: number;
  totalAmount: string;
  invoicedItem: number;
  invoiceLines: any[];
}
interface TaxLine {
  taxRate: number;
  taxAmount: string;
  taxCategory: string;
  taxCode: string;
}
interface ProductVariant {
  id: number;
  sku: string;
  translations: Translation[];
}
interface Translation {
  name: string;
}
interface CustomFields {
  perItemPrice?: any;
  skuType?: any;
}

export interface ProductVariants {
  facets: Facets[];
  taxCategory: ProductsTaxCategory;
  enabled?: boolean;
  price: number;
  priceWithTax?: number;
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
  name: string;
  shortName: string;
  shortDescription: null;
  productVariantId: number;
  ean: string;
  erpId: any;
  saleUOM: string;
  hsnCode: null | string;
  baseUom: null;
  warrentyInformation: string;
  condition: string;
  packSize: number;
  minOrderQty: number;
  maxOrderQty: number;
  qtyMultiplier: number;
  grossWeight: number;
  netWeight: number;
  volume: number;
  ZINS?: boolean;
  division?: Divisions[];
  MRP: number;
  PTR?: number;
  cfas?: Cfa[];
  cfa: Cfa[];
  collections?: string[];
  isSpecial?: string;
  stock?: number;
  sales?: number;
  promotions?: Promotion[];
  packingInfo?: any;
  upcCode?: null | string;
  productInCart: number;
  margin: any;
}

export interface Promotion {
  id: number;
  name: string;
  promotionType: string;
  promotionCode: string;
  enabled: boolean;
  startsAt: string;
  endsAt: string;
  productVariantId: number;
  discount: string;
  discountType: string;
  minQtyASC: number;
  freeQtyASC: number;
  promotion: string;
}

export interface ProductsTaxCategory {
  createdAt: string;
  updatedAt: string;
  name: string;
  code?: string;
  isDefault: boolean;
  id: number;
}

export interface ProductsRequestBody {
  includeFacets: boolean;
  searchKey?: string;
  // facetFilter?: FacetFilter[];
  includeDivisions?: boolean;
  includeCfas?: boolean;
  includeCollections?: boolean;
  divisionIdFilter?: string[];
  divisionOperator?: boolean;
  divisionIds?: string[];
  facetValueIds?: string[];
  facetValueOperator?: boolean;
  collectionId?: string;
  skuCode?: string | number;
  productVariantId?: string | number;
  statusFilter?: string;
  sortDirection?: string;
  sortBy?: string;
  inviteId?: string;
}

export interface FetchProductsParams {
  workspaceId: string;
  params: {
    pageNo: number;
    pageSize: number | undefined;
    customerId?: string;
  };
  body: {
    searchKey?: string;
    includeFacets: boolean;
    includeDivisions: boolean;
    includeCfas: boolean;
    skuCode: string;
    sortDirection: string;
    sortBy: string;
    customerId?: string;
  };
  dispatchFilter: boolean;
}

export interface ProductsRequestParams {
  pageNo?: number;
  pageSize?: number;
  customerId?: string;
  sellerWorkspaceId?: number;
}
export interface FacetFilter {
  facetId: number;
  facetValueId: number[];
}
export interface CreateProductRequest {
  parentSku: string;
  name: string;
  productVariants: ProductVariantList[];
  customFields: any;
  productAttributes: ProductAttribute[];
}

export interface ProductVariantList {
  name: string;
  sku: string;
  sortOrder: number;
  shortName: string;
  shortDescription: string;
  listPrice: number;
  taxCategoryId: number;
  ean: string;
  hsnCode: string;
  baseUom: string;
  packSize: number;
  minOrderQty: number;
  maxOrderQty: number;
  qtyMultiplier: number;
  grossWeight: number;
  netWeight: number;
  volume: number;
  warrentyInformation: string;
  condition: string;
  facets: FacetListObj[];
  MRP?: number;
  upcCode?: null | string;
}

export interface FacetListObj {
  name: string;
  facetCode: string;
  facetValues: FacetValueList[];
}

export interface FacetValueList {
  facetValue: string;
  facetValueCode: string;
}

export interface ProductAttribute {
  baseUom: string;
  packSize: number;
}

export interface CreateProductResponse {
  name: string;
  description: string;
  id: number;
  variants: Variant[];
  facetValues: any[];
}

export interface Variant {
  id: number;
  name: string;
  sku: string;
  sortOrder: number;
  price: number;
  facetValues: FacetValues[];
  taxCategory: ProductTaxCategory;
  variantAttributes: VariantAttributes;
}

export interface FacetValues {
  createdAt: string;
  updatedAt: string;
  code: string;
  id: number;
  facet: FacetList;
  translations: Translation2[];
  languageCode: string;
  name: string;
}

export interface FacetList {
  createdAt: string;
  updatedAt: string;
  isPrivate: boolean;
  code: string;
  id: number;
  translations: Translations[];
  languageCode: string;
  name: string;
}

export interface Translations {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  id: number;
}

export interface Translation2 {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  id: number;
}
export interface VariantAttributes {
  id: string;
  createdDate: string;
  updatedDate: string;
  productVariantId: string;
  ean: string;
  erpId: string;
  vairantCode: string;
  saleUOM: string;
  hsnCode: string;
  baseUom: string;
  warrentyInformation: string;
  condition: string;
  packSize: number;
  minOrderQty: number;
  maxOrderQty: number;
  qtyMultiplier: number;
  grossWeight: number;
  netWeight: number;
  volume: number;
  MRP?: number;
  upcCode?: null | string;
}

export interface TaxCategoryResponse {
  taxCategory: ProductTaxCategory[];
  totalRecords: number;
  startRecord: number;
  endRecord: number;
  status: string;
  statusCode: number;
}

export interface ProductTaxCategory {
  createdAt: string;
  updatedAt: string;
  name: string;
  isDefault: boolean;
  id: number;
  taxRates: TaxRate[];
}

export interface TaxRate {
  createdAt: string;
  updatedAt: string;
  name: string;
  enabled: boolean;
  value: number;
  id: number;
  categoryId: number;
}

export interface ProductDetailsInputData {
  PTR?: number;
  title: string;
  shortTitle: string;
  description: string;
  sku: string;
  upc: string;
  hsn: string;
  price: string;
  msrp?: number;
  sortOrder: number;
  minOrderQty: number;
  maxOrderQty: number;
  qtyMultiplier: number;
  warranty: string;
  condition: string;
  baseUom: string;
  packSize: number;
  grossWeight: number;
  netWeight: number;
  volume: number;
  taxCategory: number;
  facets?: Facets[];
  taxCategoryName: string | undefined;
  ZINS?: boolean;
  division?: Divisions[];
  MRP?: string;
  cfa?: Cfa[];
  collections?: string[];
  stock?: number;
  sales?: number;
  packingInfo?: any;
}

export interface facetDataObj {
  id: string;
  name: string;
  values: string[];
  limit: number;
  isDisabled: boolean;
}
export interface facetObj {
  name: string;
  facetCode: string;
  facetValues: {
    facetValue: string;
    facetValueCode: string;
  }[];
}

export interface FacetName {
  name: string;
  id: number;
}

export interface ProductsFacetValue {
  facetValue: string;
  id: number;
}

export interface ProductFacet {
  id: number;
  parentId?: number;
  selected: boolean;
  value: string;
}

export interface ModifiedProducts {
  productVariantId: number;
  quantity: number;
}

export interface Divisions {
  id: string;
  name: string;
  code: string;
  workspaceId: string;
  isDefault: boolean;
  createdDate: string;
  updatedDate: string;
  headDivisionId?: any;
}

export interface AddDivisionsToProductResponse {
  id: string;
  createdDate: any;
  updatedDate: any;
  divisionId: string;
  productVariantId: string;
}
export interface Input {
  facetValueIds: any[];
  skip: number;
  take: string;
}

export interface Cfa {
  id: string;
  fulfillmentLocationCode: string;
  physicalAddress: any;
  supplierName: string;
  fulfillmentAddress: string;
  GSTNumber: string;
  businessPan: string;
  postalCode: string;
  isActive: boolean;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  stateId: string;
  cityId: any;
  country: string;
  phone: any;
  state: CfaState;
}

export interface CfaState {
  id: string;
  name: string;
  stateCode: string;
  isoCode: any;
  gstStatecode: string;
  createdDate: string;
  updatedDate: string;
}

export interface RecommendedProducts {
  productVariantId: number;
  skuCode: string;
  productTitle: string;
  currentStock: number;
  marginValue: string;
  marginPercentage: string;
  unitSalePrice: string;
  unitPrice: string;
  taxCategory: string;
  taxApplied: string;
  unitPriceWithTax: string;
  linePrice: string;
  linePriceWithTax: string;
  packSize: number;
  recommendedQty: number;
  adjustments?: Adjustment[];
  sales: number;
}
export interface RecommendedProductsResponse {
  totalRecords: number;
  startRecord: number;
  endRecord: number;
  recommendedProducts: RecommendedProducts[];
}

export interface Adjustment {
  promotionId: number;
  lineDiscount: number;
  promotionCode: string;
  promotionType: string;
  minQty: number;
  freeQty: number;
  discountConfigured: string;
}
export interface RecommendedProductsBody {
  inventoryDays?: number;
  multiplier?: number;
  fulFillmentLocationId?: string;
  divisionIds?: string[];
  customerId: string;
}

export interface UpdateRecommendedProductRequest {
  workspaceId: string;
  body: {
    sku: string;
    quantity: number;
    fulFillmentLocationId: string;
    stock: number;
    sales: number;
  };
}

export interface CollectionData {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  slug: string;
  description: string;
  id: number;
  parentId: number;
}
