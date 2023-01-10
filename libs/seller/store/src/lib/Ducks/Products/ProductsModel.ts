export interface Products {
  total: number;
  startRecord: number;
  endRecord: number;
  productVariantsData: ProductVariantsDaum[];
}

export interface ProductVariantsDaum {
  createdAt: string;
  updatedAt: string;
  deletedAt: any;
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
  translations: Translation[];
  productVariantAttribute: variantAttribute;
  productVariantPrices: ProductVariantPrice[];
  product: Product;
  taxCategory: TaxCategory;
  price: number;
  priceWithTax: number;
}

export interface variantAttribute {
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
}
export interface Translation {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  shortName: string;
  shortDescription: any;
  id: number;
}

export interface ProductVariantPrice {
  createdAt: string;
  updatedAt: string;
  price: number;
  id: number;
  channelId: number;
}

export interface Product {
  createdAt: string;
  updatedAt: string;
  deletedAt: any;
  parentSku: string;
  enabled: boolean;
  id: number;
}

export interface TaxCategory {
  createdAt: string;
  updatedAt: string;
  name: string;
  isDefault: boolean;
  id: number;
}
