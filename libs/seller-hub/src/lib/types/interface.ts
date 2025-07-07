export interface PriceUpdatedProduct {
  productId: number;
  pvId: number;
  price: number;
  // ptr: number;
}

export type ProductPriceUpdateMap = Record<string, PriceUpdatedProduct>;

export interface ValidationResult {
  error?: string;
  success: boolean;
}

export type ValidationRule = (
  value: string,
  error?: string
) => ValidationResult;
