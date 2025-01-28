import { LineInOrder, Promotion } from '@zonofi/seller-rtk-store';

export interface SelectedProduct {
  productVariantId: number;
  minOrderQty: number;
  qty?: number;
  orderId?: number;
  newQty?: number;
}

export interface ProductVariantCategory {
  categoryId: number;
  categoryName: string;
  categoryCode: string;
}

export interface ProductDetailsList {
  sku: string;
  name: string;
  productVariantId?: number;
  minOrderQty: number;
  isAddedToCart: boolean;
  addedQty: number;
  lineInOrder?: LineInOrder;
  pts?: number;
  ptr?: number;
  margin?: number;
  offer?: boolean;
  moqError?: boolean;
  promotions?: Promotion[];
  discountedPrice?: number;
  productImage?: string;
  updatingQty?: boolean;
  isLoading?: boolean;
  categories?: ProductVariantCategory[];
}
