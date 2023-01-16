export interface Products {
  total: number;
  startRecord: number;
  endRecord: number;
  products: Product[];
  facets: Facet2[];
}

export interface Product {
  parentSku: string;
  enabled: boolean;
  id: number;
  productVariants: ProductVariant[];
}

export interface ProductVariant {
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

export interface Value {
  id: number;
  name: string;
  facetValueCode: string;
  createdAt: string;
  updatedAt: string;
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
  values: Value2[];
  name: string;
}

export interface Value2 {
  createdAt: string;
  updatedAt: string;
  code: string;
  id: number;
  productVariantsCount: number;
  name: string;
}

// export interface Products {
//   total: number;
//   startRecord: number;
//   endRecord: number;
//   products: Product[];
//   facetData: FacetDaum[];
// }

// export interface ProductVariantsDaum {
//   createdAt: string;
//   updatedAt: string;
//   deletedAt: any;
//   enabled: boolean;
//   sku: string;
//   sortOrder: number;
//   stockOnHand: number;
//   stockAllocated: number;
//   outOfStockThreshold: number;
//   useGlobalOutOfStockThreshold: boolean;
//   trackInventory: string;
//   id: number;
//   taxCategoryId: number;
//   productId: number;
//   translations: Translation[];
//   productVariantAttribute: variantAttribute;
//   productVariantPrices: ProductVariantPrice[];
//   product: Product;
//   taxCategory: TaxCategory;
//   price: number;
//   priceWithTax: number;
//   color?: string;
// }
// export interface FacetDaum {
//   createdAt: string;
//   updatedAt: string;
//   isPrivate: boolean;
//   code: string;
//   name: string;
//   id: number;
//   values: Value[];
// }
// export interface Value {
//   createdAt: string;
//   updatedAt: string;
//   code: string;
//   id: number;
//   productVariantsCount: number;
// }
export type ProductDetailsResponseList = ProductDetailsResponse[];

export interface ProductDetailsResponse {
  parentSku: string;
  enabled: boolean;
  id: number;
  productVariants: ProductVariant[];
}
// export interface ProductDetailsResponse {
//   createdAt: string;
//   updatedAt: string;
//   deletedAt: any;
//   enabled: boolean;
//   sku: string;
//   sortOrder: number;
//   stockOnHand: number;
//   stockAllocated: number;
//   outOfStockThreshold: number;
//   useGlobalOutOfStockThreshold: boolean;
//   trackInventory: string;
//   id: number;
//   taxCategoryId: number;
//   productId: number;
//   options: any[];
//   facetValues: FacetValue[];
//   taxCategory: TaxCategory;
//   assets: any[];
//   featuredAsset: any;
//   productVariantAttribute: variantAttribute;
//   productVariantPrices: ProductVariantPrice[];
//   translations: Translation3[];
//   price: number;
//   priceWithTax: number;
//   listPrice: number;
//   listPriceIncludesTax: boolean;
//   taxRateApplied: TaxRateApplied;
//   currencyCode: string;
//   languageCode: string;
//   name: string;
//   shortName: string;
//   shortDescription: string;
// }
// export interface variantAttribute {
//   id: string;
//   createdDate: string;
//   updatedDate: string;
//   productVariantId: string;
//   ean: string;
//   erpId: string;
//   vairantCode: string;
//   saleUOM: string;
//   hsnCode: string;
//   baseUom: string;
//   warrentyInformation: string;
//   condition: string;
//   packSize: number;
//   minOrderQty: number;
//   maxOrderQty: number;
//   qtyMultiplier: number;
// }
// export interface Translation {
//   createdAt: string;
//   updatedAt: string;
//   languageCode: string;
//   name: string;
//   shortName?: string;
//   shortDescription?: any;
//   id: number;
// }

// export interface ProductVariantPrice {
//   createdAt: string;
//   updatedAt: string;
//   price: number;
//   id: number;
//   channelId: number;
// }

// export interface Product {
//   createdAt: string;
//   updatedAt: string;
//   deletedAt: any;
//   parentSku: string;
//   enabled: boolean;
//   id: number;
//   featuredAsset?: any;
//   translations?: Translation[];
//   languageCode?: string;
//   name?: string;
//   slug?: string;
//   description?: string;
// }

// export interface TaxCategory {
//   createdAt: string;
//   updatedAt: string;
//   name: string;
//   isDefault: boolean;
//   id: number;
// }

// export interface FacetValue {
//   createdAt: string;
//   updatedAt: string;
//   code: string;
//   id: number;
//   facet?: Facet;
//   translations: Translation2[];
//   languageCode?: string;
//   name?: string;
// }

// export interface Facet {
//   createdAt: string;
//   updatedAt: string;
//   isPrivate: boolean;
//   code: string;
//   id: number;
//   translations: Translation[];
//   languageCode: string;
//   name: string;
// }
// export interface Translation2 {
//   createdAt: string;
//   updatedAt: string;
//   languageCode: string;
//   name: string;
//   id: number;
// }

// export interface Translation3 {
//   createdAt: string;
//   updatedAt: string;
//   languageCode: string;
//   name: string;
//   shortName: string;
//   shortDescription: string;
//   id: number;
// }
// export interface TaxRateApplied {
//   value: number;
//   enabled: boolean;
//   name: string;
//   id: string;
//   createdAt?: string;
//   updatedAt?: string;
//   categoryId?: number;
//   category?: Category;
//   zone?: Zone;
//   customerGroup?: any;
// }
// export interface Category {
//   createdAt: string;
//   updatedAt: string;
//   name: string;
//   isDefault: boolean;
//   id: number;
// }
// export interface Zone {
//   createdAt: string;
//   updatedAt: string;
//   name: string;
//   id: number;
// }

export interface ProductDetailsRequest {
  productVariantIds: number[];
  workspaceId: string;
}

export interface createProductRequest {
  parentSku: string;
  name: string;
  productVariants: ProductVariant[];
  facets: any[];
  customFields: CustomFields;
  productAttributes: ProductAttribute[];
}

// export interface ProductVariant {
//   name: string;
//   sku: string;
//   sortOrder: number;
//   shortName: string;
//   shortDescription: string;
//   listPrice: string;
//   taxCategoryId: string;
//   enabled: boolean;
//   isDeleted: boolean;
//   erpId: string;
//   vairantCode: string;
//   saleUOM: string;
//   ean: string;
//   hsnCode: string;
//   baseUom: string;
//   packSize: number;
//   minOrderQty: number;
//   maxOrderQty: number;
//   qtyMultiplier: number;
//   grossWeight: number;
//   netWeight: number;
//   volume: number;
//   warrentyInformation: string;
//   condition: string;
//   facets: Facet[];
// }

export interface Facet {
  name: string;
  facetCode: string;
  facetValues: FacetValue[];
}

export interface FacetValue {
  facetValue: string;
  facetValueCode: string;
}

export interface CustomFields {}

export interface ProductAttribute {
  baseUom: string;
  packSize: number;
}
