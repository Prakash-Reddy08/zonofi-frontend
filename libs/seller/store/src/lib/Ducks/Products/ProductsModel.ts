export interface Products {
  total: number;
  startRecord: number;
  endRecord: number;
  products: Product[];
  facets: Facet[];
}

export interface Product {
  parentSku: string;
  enabled: boolean;
  id: number;
  productVariants: ProductVariant[];
}

export interface ProductVariant {
  enabled: boolean,
  facets: Facet[];
  taxCategory: TaxCategory;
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
  shortDescription: string;
  productVariantId: string;
  ean: string;
  erpId: string;
  saleUOM: string;
  hsnCode: string;
  baseUom: string;
  warrentyInformation: string;
  condition: string;
  packSize: number;
  minOrderQty: number;
  maxOrderQty: number;
  qtyMultiplier: number;
  color?: string;
}

export interface Facet {
  id: number;
  name: string;
  facetCode: string;
  createdAt: string;
  updatedAt: string;
  values: Value[];
}

export interface TaxCategory {
  createdAt: string;
  updatedAt: string;
  name: string;
  isDefault: boolean;
  id: number;
}

export interface Facet2 {
  createdAt: string;
  updatedAt: string;
  isPrivate: boolean;
  code: string;
  id: number;
  values: Value[];
  name: string;
}

export interface Value {
  id: number;
  facetValue: string;
  facetValueCode: string;
  createdAt: string;
  updatedAt: string;
  parentId?: number;
}

export type ProductDetailsResponseList = ProductDetailsResponse[];

export interface ProductDetailsResponse {
  parentSku: string;
  enabled: boolean;
  id: number;
  productVariants: ProductVariant[];
}

export interface ProductDetailsRequest {
  productVariantIds: number[];
  workspaceId: string;
}

export interface createProductRequest {
  parentSku: string;
  name: string;
  productVariants: ProductVariant[];
  facets: any[];
  customFields: any;
  productAttributes: ProductAttribute[];
}

export interface FacetValue {
  facetValue: string;
  facetValueCode: string;
}

export interface ProductAttribute {
  baseUom: string;
  packSize: number;
}

export interface FacetData {
  facetId: number;
  facetValueId: number[];
}
