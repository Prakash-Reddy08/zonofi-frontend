import { Invoice, OfflinePaymentDetails } from '@zonofi/seller-rtk-store';

export interface ReviewAcceptFormData extends OfflinePaymentDetails {}

export interface SelectedInvoices extends Invoice {
  outstandingAmount: number;
  remainingAmount: number;
  adjustedAmount: number;
}

export enum InputType {
  ALPHABETIC = 'alphabetic',
  ALPHANUMERIC = 'alphanumeric',
  NUMERIC = 'numeric',
  ALPHANUMERIC_SPECIAL = 'alphanumeric_special',
}
