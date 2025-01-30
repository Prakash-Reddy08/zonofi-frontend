import { LineInOrder, Promotion } from '@zonofi/seller-rtk-store';

export interface SelectedProduct {
  productVariantId: number;
  minOrderQty: number;
  qty?: number;
  orderId?: number;
  newQty?: number;
}
