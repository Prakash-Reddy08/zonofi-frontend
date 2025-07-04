export interface PriceUpdatedProduct {
  productId: number;
  pvId: number;
  price: number;
  ptr: number;
}

export type ProductPriceUpdateMap = Record<string, PriceUpdatedProduct>;
