export interface CreateOrderResponse {
  id: number;
  documentDate: string;
  status: string;
  orderConfirmationETA: string;
  subTotal: string;
  subTotalWithTax: string;
  total: string;
  totalWithTax: string;
  createdAt: string;
  updatedAt: string;
  orderMetaData: OrderMetaData;
  orderHistory: any[];
  orderLine: any[];
  totalQuantity: number;
  facets: any[];
}

export interface OrderMetaData {
  id?: string;
  orderId?: string;
  suggestedOrderNumber: string;
  refOrderNumber: string;
  erpOrderNumber: string;
  erpOrderDate: string;
  generationType: string;
  isEditEventTriggered?: boolean;
  createdDate?: string;
  updatedDate?: string;
}

export interface CreateOrderRequest {
  documentDate: string;
  customerId: string;
  status: string;
  orderMetaData: OrderMetaData;
  orderLine?: any[];
}

export interface ActiveOrder {
  id: string;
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
  productVariantId: string;
  quantity: number;
}
