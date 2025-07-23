import { Invoice } from '@zonofi/zono-money-store';

export interface PriceUpdatedProduct {
  productId: number;
  pvId: number;
  price: number;
  ptr?: number;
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

export enum DateRangeKeys {
  Today = 'Today',
  Yesterday = 'Yesterday',
  ThisWeek = 'This Week',
  LastWeek = 'Last Week',
  ThisMonth = 'This Month',
  Last3Months = 'Last 3 Months',
}

export interface ChipDataItem {
  id: string;
  value: string;
  selected: boolean;
}

export interface FieldState {
  key: string;
  label: string;
  type?: string;
  prefix?: string;
  value?: string;
  required?: boolean;
}

export interface MediaItem {
  id: number;
  path: string;
  name: string;
  mime: string;
}

export interface PaymentDetailsState {
  paymentDetails: FieldState[];
  paymentMedia: MediaItem[];
  paymentInvoice: Invoice[];
}

export type PaymentDetailValue = string | number | undefined;
export type PaymentDetailsMap = Record<string, PaymentDetailValue>;
