export interface Products {
  productVariantsData: ProductVariantsData[];
  total: number;
  startRecord: number;
  endRecord: number;
}

export interface ProductVariantsData {
  createdAt: string;
  updatedAt: string;
  deletedAt: any;
  enabled: boolean;
  id: number;
  productVariantPrices: ProductVariantPrice[];
  translations: Translation[];
  sku: string;
  sortOrder: number;
  stockOnHand: number;
  stockAllocated: number;
  outOfStockThreshold: number;
  useGlobalOutOfStockThreshold: boolean;
  trackInventory: string;
  productId: number;
  productVariantAttribute: ProductVariantAttribute;
  product: Product;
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

interface Product {
  createdAt: string;
  updatedAt: string;
  deletedAt: null;
  parentSku: string;
  enabled: boolean;
  id: number;
}

interface ProductVariantPrice {
  createdAt: string;
  updatedAt: string;
  price: number;
  id: number;
  channelId: number;
}

interface Translation {
  createdAt: string;
  updatedAt: string;
  languageCode: string;
  name: string;
  shortDescription: string;
  id: number;
  shortName: string;
}

export interface ProductsRequestParams {
  searchKey?: string;
  pageNo?: number;
  pageSize?: number;
}
