export interface Products {
  total: number;
  startRecord: number;
  endRecord: number;
  products: Product[];
  facets: Facets[];
}

export interface Facets {
  createdAt: string;
  updatedAt: string;
  isPrivate: boolean;
  code: string;
  id: number;
  values: Value[];
  name: string;
}

export interface Value {
  createdAt: string;
  updatedAt: string;
  code: string;
  id: number;
  productVariantsCount: number;
  name: string;
}

export interface Product {
  parentSku: string;
  enabled: boolean;
  id: number;
  productVariants: ProductVariants[];
}

export interface ProductSKUsRequest {
  skuCodes: string[];
}

export interface ProductVariants {
  enabled: boolean,
  facets: any[];
  taxCategory: ProductsTaxCategory;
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
  shortDescription: null;
  productVariantId: string;
  ean: null;
  erpId: null;
  saleUOM: string;
  hsnCode: null | string;
  baseUom: null;
  warrentyInformation: string;
  condition: string;
  packSize: number;
  minOrderQty: number;
  maxOrderQty: number;
  qtyMultiplier: number;
}

export interface ProductsTaxCategory {
  createdAt: string;
  updatedAt: string;
  name: string;
  isDefault: boolean;
  id: number;
}

export interface ProductsRequestParams {
  includeFacets: boolean;
  searchKey?: string;
}
