import { Location } from '../cfa';
import { existingProductList, Pricing } from '../price-list';

export enum ProductSegmentMetric {
  NON_MOVING = 'Non Moving',
  NEW_LAUNCH = 'New Launch',
  SLOW_MOVING = 'Slow Moving',
  FAST_MOVING = 'Fast Moving',
  TOP_GROSSING = 'Top Grossing',
}

export interface CategoryFilterItem {
  categoryCode: string;
  categoryId: number;
  categoryName: string;
  selected?: boolean;
}

export interface Products {
  total: number;
  startRecord: number;
  endRecord: number;
  products: Product[];
  categoryCodes: CategoryFilterItem[];
  categoryTree: CategoryTreeItem[];
  totalActive?: number;
  totalInactive?: number;
  totalUnderPromotions?: number;
  divisionSummary: ProductDivisionSummary[];
  cfaSummary: CfaSummary[];
  status?: string;
  statusCode?: number;
  input?: Input;
  priceList: Pricing[];
  segmentsSummary: ProductSegment[];
  modifiedProducts: Product[];
  existingProductList: existingProductList[];
  totalRecords: number;
}

interface DropdownInputProps {
  value: string;
  label: string;
}

export interface ProductFormDetails {
  id?: number;
  productId?: number;
  productVariantId?: number;
  title: string;
  sku: string;
  description: string;
  upc: string;
  hsn: string;
  headDivision: DropdownInputProps;
  division: DropdownInputProps;
  collection: string;
  pts: string;
  ptr: string;
  mrp: string;
  tax: DropdownInputProps;
  uom: DropdownInputProps;
  packSize: string;
  boxQty: string;
  currentStock: string;
  cfaInventory: string;
  sales: string;
  inventoryDays: string;
  sortOrder: string;
  minOrderQty: string;
  maxOrderQty: string;
  qtyMultiplier: string;
  conditions: string;
  zins: boolean;
  shelfLife: string;
  grossWeight: string;
  netWeight: string;
  volume: string;
  cfas?: Location[];
  manufacturingDate?: string;
  expiryDate: string;
  category: DropdownInputProps;
  warrentyInformation?: string;

  expiryBeforeAfter: DropdownInputProps;
  period: DropdownInputProps;
  erpId?: string;
  erpUOM?: string;
  erpEAN?: string;
  erpPriceUOM?: string;
  enableErp: boolean;
  quantity: string;
}

export interface ProductUpload {
  id: number;
  productImages: string[];
  productName: string;
  description: string;
  skuCode: string;
  upcCode: string;
  hsnCode: string;
  headDivisionCode: string;
  divisionCode: divisionCodes;
  manufacturingDate: string;
  expiryDate: string;
  expiryBeforeAfter: string;
  expiryPeriod: string;
  buyerPrice: string;
  sellerPrice: string;
  mrp: string;
  taxCategory: string;
  minOrderQuantity: string;
  maxOrderQuantity: string;
  baseUnitOfMeasurement: string;
  quantity: string;
  packSize: string;
  quantityMultiplier: string;
  currentStock: string;
  cfaInventory: string;
  sales: string;
  inventoryDays: string;
  sortOrder: string;
  shelfLife: string;
  conditions: string;
  warrantyInformation: string;
  grossWeight: string;
  netWeight: string;
  volume: string;
  cfa: string;
  categoryCode: string;
}

interface divisionCodes {
  divisionCode?: string;
  name?: string;
  headDivision?: headDivision;
}

interface headDivision {
  headDivisionName?: string;
  headDivisionCode?: string;
}

interface CfaSummary {
  cfaCode: string;
  cfaId: string;
  supplierName: string;
  minOrderQty: number;
}

export interface ProductDivisionSummary {
  divisionCode: string;
  divisionId: string;
  name: string;
}

// Updated
export interface Facet {
  createdAt: string;
  updatedAt: string;
  isPrivate: boolean;
  channelId: number;
  id: number;
  values?: {
    createdAt: string;
    updatedAt: string;
    code: string;
    id: number;
    productVariantsCount: number;
    name: string;
    facetValue?: string;
    facetValueCode?: string;
  }[];
  facetValues?: {
    createdAt: string;
    updatedAt: string;
    code: string;
    id: number;
    productVariantsCount: number;
    name: string;
    facetValue?: string;
    facetValueCode?: string;
  }[];
  facetCode: string;
  name: string;
}

export interface Product {
  parentSku: string;
  enabled: boolean;
  id: number;
  totalOrders?: number;
  totalQuantity?: number;
  totalOrderValue?: number;
  productVariants: ProductVariants[];
  productAsset?: any;
  source?: string;
  preview?: string;
  workspaceId?: string;
  isModified?: boolean;
}

export interface ProductSegment {
  segmentId: string;
  segmentName: ProductSegmentMetric;
}

export interface ProductVariants {
  name: string;
  sku: string;
  sortOrder?: number;
  shortName?: string;
  shortDescription?: string | null;
  listPrice?: number | any;
  taxCategoryId?: number;
  taxCategoryCode?: string;
  hsnCode?: string | null;
  baseUom?: string | null;
  packSize?: number;
  minOrderQty?: number;
  maxOrderQty?: number;
  qtyMultiplier?: number;
  grossWeight?: number;
  netWeight?: number;
  volume?: number;
  segments?: ProductSegment[];
  warrentyInformation?: string;
  condition?: string;
  facets?: Facet[];
  MRP?: number;
  PTR?: number;
  mPTR?: number;
  upcCode?: null | string;
  taxCategory?: ProductsTaxCategory;
  enabled?: boolean;
  price: number;
  ZINS?: boolean;
  collections?: string[];
  isSpecial?: string;
  stock?: number;
  sales?: number;
  promotions?: Promotion[];
  packingInfo?: any;
  minRemShelfLife?: number;
  id?: number;
  productId?: number;
  productVariantId?: number;
  manufacturingDate?: string;
  expiryDate?: string;
  bestBeforeOrAfter?: string;
  bestAfter?: string;
  ean?: string;
  erpId?: string | any;
  erpUOM?: string;
  erpPriceUOM?: string;
  quantity?: number | string;
  parentSku?: string;
  isSelected?: boolean;
  mPrice?: number;
  stockOnHand?: number;
  stockAllocated?: number;
  outOfStockThreshold?: number;
  useGlobalOutOfStockThreshold?: boolean;
  trackInventory?: string;
  saleUOM?: string;
  division?: Divisions[];
  categories?: CategoryFilterItem[];
  cfas?: Cfa[];
  cfa?: Cfa[];
  productInCart?: number;
  productInOrder?: boolean;
  margin?: string;
  isActiveForOrderCfaIds?: string[];
  categoryName?: string;
  categoryCode?: string;
  isLocked?: boolean;
  redirectUrl?: string;
  stockQuantity?: string;
  caseSize?: number;
  additionalUOM?: string;
  weightUOM?: string;
  popularity?: number;
  salesOrg?: any;

  // Unified assets
  assets?:
    | {
        fileName: string;
        mimeType: string;
        sequence: number;
        type: string;
        subType: string;
        isArchived: number;
        isNewAsset: number;
      }[]
    | Asset[]
    | any;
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
  slab?: {
    to: number;
    from: number;
    discount?: number;
    freeQuantity?: number;
  }[];
}

interface ProductsTaxCategory {
  createdAt?: string;
  updatedAt?: string;
  name: string;
  code?: string;
  isDefault?: boolean;
  id?: number;
}

export interface ProductsRequestBody {
  sellerWorkspaceId?: string;
  includeFacets?: boolean;
  searchKey?: string;
  includeDivisions?: boolean;
  includeCfas?: boolean;
  includeCollections?: boolean;
  includeAllProducts?: boolean;
  includeCategoryCodesList?: boolean;
  includeCategoryTreeList?: boolean;
  categoryCodes?: string[];
  divisionIds?: string[];
  skuCode?: string;
  productVariantId?: number;
  productVariantIds?: number[];
  statusFilter?: string;
  sortDirection?: string;
  pageNo?: number;
  pageSize?: number;
  sortBy?: string;
  customerId?: string;
  cfaIds?: string[];
  channelIds?: string[];
  customerIds?: string[];
  schemeType?: string[];
  pincode?: string[];
  priceListId?: string;
  groupByProduct?: boolean;
  productIds?: number[];
  segmentIds?: string[];
}

interface ProductsRequestParams {
  pageNo?: number;
  pageSize?: number;
  customerId?: string;
  sellerWorkspaceId?: string;
}

export interface ProductsRequest {
  workspaceId: string;
  params: ProductsRequestParams;
  body: ProductsRequestBody;
  dispatchFilter?: boolean;
}

interface Categories {
  category: string;
  subCategory?: {
    category: string;
    subCategory?: {
      category: string;
    };
  };
}

export interface CreateProductRequest {
  parentSku: string;
  name: string;
  id?: number;
  productVariants: ProductVariants[];
  divisionCFACodes?: {
    cfaCode: string;
    divisionCode: string;
    isActive: boolean;
  }[];
  categories?: Categories[];
  customFields: any;
  productAttributes: ProductAttribute[];
}

interface ProductAttribute {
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

interface Variant {
  id: number;
  name: string;
  sku: string;
  sortOrder: number;
  price: number;
  facetValues: Facet[];
  taxCategory: ProductTaxCategory;
  variantAttributes: VariantAttributes;
}

interface FacetList {
  createdAt: string;
  updatedAt: string;
  isPrivate: boolean;
  code: string;
  id: number;
  translations: Translations[];
  languageCode: string;
  name: string;
}

interface Translations {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  id: number;
}

interface Translation2 {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  id: number;
}
interface VariantAttributes {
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

interface ProductTaxCategory {
  createdAt: string;
  updatedAt: string;
  name: string;
  isDefault: boolean;
  id: number;
  taxRates: TaxRate[];
}

interface TaxRate {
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
  description: any;
  sku: string;
  upc: any;
  hsn: any;
  price: string;
  msrp?: number;
  sortOrder: number;
  minOrderQty: number;
  maxOrderQty: number;
  qtyMultiplier: number;
  warranty: string;
  condition: string;
  baseUom: any;
  packSize: number;
  grossWeight: number;
  categoryName: string;
  categoryCode: string;
  netWeight: number;
  volume: number;
  taxCategory: number;
  facets?: Facet[];
  taxCategoryName: string | undefined;
  categories: CategoryFilterItem[];
  ZINS?: boolean;
  division?: Divisions[];
  MRP?: string;
  cfa?: Cfa[];
  collections?: string[];
  stock?: number;
  sales?: number;
  packingInfo?: any;
  minRemShelfLife?: number;
  isActiveForOrderCfaIds?: string[];
}

export interface ModifiedProducts {
  productVariantId: number;
  quantity: number;
}

interface Divisions {
  id: string;
  name: string;
  code: string;
  workspaceId: string;
  isDefault: boolean;
  createdDate: string;
  updatedDate: string;
  headDivisionId?: any;
  divisionId?: any;
  divisionCode?: string;
  headDivision?: {
    id: string;
    code: string;
    name: string;
  };
}

export interface AddDivisionsToProductResponse {
  id: string;
  createdDate: any;
  updatedDate: any;
  divisionId: string;
  productVariantId: string;
}
interface Input {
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
  cityName: string;
  state: CfaState;
  email: string;
  cfaCode?: string;
  minOrderQty: number;
  cfaId: string;
}

interface CfaState {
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

interface Adjustment {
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
export interface ProductLockRequest {
  cfaId: string;
  productVariantId: string;
  isActiveForOrder: boolean;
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

export interface CategoryTreeItem {
  id: string;
  name: string;
  categoryCode: string;
  description?: string;
  parentId: string | null;
  children: CategoryTreeItem[];
}

export interface DownloadProductListRequest {
  workspaceId: string;
  body: {
    searchKey: string;
    includeFacets: boolean;
    includeDivisions: boolean;
    includeCfas: boolean;
    includeCategoryCodesList: boolean;
    skuCode: string;
    sortDirection: string;
    sortBy: string;
    segmentIds?: string[];
    inventoryFilter: string;
    stockFilter: string;
    divisionIds: any[];
    schemeType: string[];
    cfaIds: any[];
    categoryCodes: any[];
    statusFilter: string;
    collectionIds: any[];
  };
}

export interface DownloadProductListResponse {
  message: string;
}

export interface DownloadedProductsHistoryRequest {
  workspaceId: string;
}

export interface DownloadedProductsHistoryResponse {
  Key: string;
  LastModified: string;
  ETag: string;
  Size: number;
  StorageClass: string;
}

export interface DownloadGeneratedProductListRequest {
  workspaceId: string;
  key: string;
}

export interface DownloadGeneratedProductListResponse {
  userId: string;
  data: {
    signedUrl: {
      signedURL: string;
    };
  };
}

export interface GeneratedProductListEventResponse {
  data: {
    signedUrl: {
      signedURL: string;
    };
  };
}

export interface PriceProductListItem {
  productId?: number;
  productVariantId: number;
  name: string;
  ptr: number;
  pts: number;
  cfas?: Cfa[];
  sku?: string;
  oldPts?: number;
  assets?: Asset[];
}

export type PriceListMobileState = {
  inputValue: string;
  isEnabled: boolean;
  modalType: string;
  date: Date | undefined;
  open: boolean;
};

export interface Asset {
  filename: string;
  redirectUrl: string;
  sequenceNo: number;
  subType: string;
}

export interface MatchedProductResponse {
  items: {
    matches: {
      originalInput: MatchedProductOriginInput;
      matchedProducts: MatchedProduct[];
    }[];
    totalMatches: number;
  };
}
export interface MatchedProductOriginInput {
  title: string;
  quantity: number;
}
export interface MatchedProduct {
  productId: number;
  variantId: number;
  title: string;
  moq: number;
  price: number;
  imageUrl: string;
}

export interface ParseImageToProductsRequest {
  workspaceId: string;
  sellerWorkspaceId: string;
  body: FormData;
}

export interface ParseImageToProductsResponse {
  items: PIItems;
}

export interface PIItems {
  matches: PIMatch[];
  totalMatches: number;
}

export interface PIMatch {
  originalInput: PIOriginalInput;
  matchedProducts: PIMatchedProduct[];
}

export interface PIOriginalInput {
  title: string;
  quantity: number;
}

export interface PIMatchedProduct {
  productId: number;
  variantId: number;
  title: string;
  moq: number;
  price: number;
  imageUrl: string;
  adjustedQuantity?: number;
  isLoading?: boolean;
}

export interface GetAllFacetsResponse {
  items: {
    createdAt: string;
    updatedAt: string;
    isPrivate: boolean;
    code: string;
    channelId: number;
    id: number;
    channel: any;
    translations: {
      createdAt: string;
      updatedAt: string;
      languageCode: string;
      name: string;
      id: number;
    }[];
    values: {
      createdAt: string;
      updatedAt: string;
      code: string;
      id: number;
    }[];
    languageCode: string;
    name: string;
  }[];
  totalItems: number;
}

export enum SelectedTemplateType {
  PARENT_PRODUCT_CATALOGUE = 'parent_product_catalogue',
  PRODUCT_CATALOGUE = 'product_catalogue',
  CATALOGUE_LIST_VIEW = 'catalogue_List_View',
}

export interface GenerateCataloguePdfRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: { templateName: SelectedTemplateType; productVariantIds: string[] };
}

export type GenerateCataloguePdfResponse = string;
