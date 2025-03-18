import { Invoice, OfflinePaymentDetails } from '@zonofi/seller-rtk-store';

export interface ReviewAcceptFormData extends OfflinePaymentDetails {
  selectedInvoices?: Invoice[] | undefined;
}
