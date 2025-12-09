import {
  Asset,
  FacetValues,
  LineDiscount,
  OrderDiscount,
  ProductSegment,
} from '@zonofi/seller-rtk-store';

export interface OrderData {
  skuCount: string;
  discount: number;
  tax: number;
  total: number;
  totalWithTax: number;
  invoiceNumber: string;
  invoiceValue: number;
  createdDate: string;
  lines: OrderDataLine[];
  importSource: string;
  poFileId: string;
  shippingAddress?: any;
  notes?: Record<string, any>;
  status: string;
  orderNumber?: string;
  customerId: string;
  customerName: string;
  notifyToBuyer: boolean;
  cfaId?: string;
  userType?: string;
  orderDiscount?: OrderDiscount;
  poNumber?: string;
  permanentAddress?: string;
  location?: string;
  paymentEnable?: boolean;
  termCondition?: string;
}

export interface OrderDataLine {
  sequence: string | number;
  orderId?: number;
  orderLineId?: number;
  poFileLineId?: string;
  skuCode: string;
  title: string;
  moq: number;
  quantity: number;
  price: number;
  newPrice: number;
  total: number;
  newQty: number;
  productVariantId: number;
  deleted: boolean;
  isEdited: boolean;
  uploadedProductName?: string;
  uploadedQty?: number;
  uploadedQuantity?: number;
  packSize?: number;
  promotionNames: Array<string>;
  segments: ProductSegment[];
  discountedPrice: number;
  discountedTotal: number;
  promotionIds: string[];
  discountType?: DiscountType;
  discount?: number;
  lineDiscount?: LineDiscount;
  cfaId?: string;
  assets?: Asset[];
  facetValues?: FacetValues[];
}

export type DiscountType = 'percent' | 'direct';
