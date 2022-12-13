export type Products = Product[];

export interface Product {
  createdAt: string;
  updatedAt: string;
  deletedAt: any;
  enabled: boolean;
  id: number;
  customFields: CustomFields;
  assets: any[];
  channel: Channel;
  facetValues: any[];
  variants: Variant[];
  translations: Translation[];
}

export interface CustomFields {
  parentSku: string;
}

export interface Channel {
  token: string;
  createdAt: string;
  updatedAt: string;
  code: string;
  defaultLanguageCode: string;
  currencyCode: string;
  pricesIncludeTax: boolean;
  id: number;
  customFields: CustomFields2;
}

export interface CustomFields2 {
  workspaceName: string;
}

export interface Variant {
  priceIncludesTax: boolean;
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
  price: number;
  priceWithTax: number;
}

export interface ProductVariantPrice {
  createdAt: string;
  updatedAt: string;
  price: number;
  id: number;
  channelId: number;
}

export interface Translation {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: any;
  id: number;
}
