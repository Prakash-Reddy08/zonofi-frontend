import { Children } from '../category';
import { Location } from '../cfa';
import { GetPriceListProduct, Pricing } from '../price-list';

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
  facets: Facets[];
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
  getPriceListProducts: GetPriceListProduct[];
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
  qtyMultiplier: DropdownInputProps;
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
}

export interface divisionCodes {
  divisionCode?: string;
  name?: string;
  headDivision?: headDivision;
}

export interface headDivision {
  headDivisionName?: string;
  headDivisionCode?: string;
}

export interface CfaSummary {
  cfaCode: string;
  cfaId: string;
  supplierName: string;
}

export interface ProductDivisionSummary {
  divisionCode: string;
  divisionId: string;
  name: string;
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
  workspaceId?: string;
  isModified?: boolean;
}

export interface ProductSKUsRequest {
  skuCodes?: string[];
  productVariantIds?: number[];
  includeDivisions?: boolean;
  includeCFAs?: boolean;
  includeCollections?: boolean;
}

export interface ProductVariants {
  isSelected?: boolean;
  facets: any[];
  taxCategory: ProductsTaxCategory;
  enabled?: boolean;
  price: number;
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
  shortDescription: string | null;
  productVariantId: number;
  ean: string;
  erpId: any;
  erpPriceUOM: string;
  erpUOM: string;
  saleUOM: string;
  hsnCode: null | string;
  baseUom: null | string;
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
  categories?: CategoryFilterItem[];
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
  productInOrder: boolean;
  margin: string;
  minRemShelfLife?: number;
  isActiveForOrderCfaIds: string[];
  categoryName: string;
  categoryCode: string;
  manufacturingDate: string;
  expiryDate: string;
  bestBeforeOrAfter: string;
  bestAfter: string;
  listPrice: any;
  quantity: string;
  isLocked?: boolean;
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
  includeCategoryCodesList?: boolean;
  includeCategoryTreeList?: boolean;
  categoryCodes?: string[];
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
  pageNo?: number;
  pageSize?: number;
  sortBy?: string;
  customerId?: string;
  cfaIds?: string[];
  customerIds?: string[];
  schemeType?: string[];
  pincode?: string[];
  isDetails?: boolean;
  priceListId?: string;
}

export interface ProductsRequestParams {
  pageNo?: number;
  pageSize?: number;
  customerId?: string;
  sellerWorkspaceId?: number;
  cfaIds?: string[];
}

export interface FetchProductsParams {
  workspaceId: string;
  params: {
    pageNo: number;
    pageSize: number | undefined;
    customerId?: string;
    cfaId?: string;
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
    includeCategoryCodesList?: boolean;
    includeCategoryTreeList?: boolean;
  };
  dispatchFilter: boolean;
}
export interface FacetFilter {
  facetId: number;
  facetValueId: number[];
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
  productVariants: ProductVariantList[];
  divisionCFACodes?: {
    cfaCode: string;
    divisionCode: string;
    isActive: boolean;
  }[];
  categories?: Categories[];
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
  taxCategoryId?: number;
  taxCategoryCode?: string;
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

  taxCategory?: ProductsTaxCategory;
  enabled?: boolean;
  price: number;
  ZINS?: boolean;
  PTR?: number;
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

  manufacturingDate: string;
  expiryDate: string;
  bestBeforeOrAfter: string;
  bestAfter: string;

  ean: string;
  erpId: string;
  erpUOM: string;
  erpPriceUOM: string;

  quantity: number;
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
  facets?: Facets[];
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
  cityName: string;
  state: CfaState;
  email: string;
  cfaCode?: string;
  minOrderQty: number;
  cfaId: string;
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

interface Category {
  id: number;
  categoryName: string;
  categoryCode: string;
  productCount?: number;
  childData?: Children[];
}

export type CategoryItem = {
  [key: string]: Category;
};

export interface CategoryObj {
  id: number;
  parentId?: number;
  isSubChild?: boolean;
  categoryName: string;
  categoryCode: string;
  description?: string;
  productCount?: number | undefined;
  childrenData?: Category[] | undefined;
  parentData: Category | null;
}

export interface CategoryTreeItem {
  children: CategoryChildren[];
  id: string;
}

export interface CategoryChildren {
  id: string;
  name: string;
  categoryCode: string;
  children: CategoryChildren[];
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

export interface ProductsRequest {
  params: ProductsRequestParams;
  workspaceId: string;
  body: ProductsRequestBody;
  dispatchFilter?: boolean;
}
