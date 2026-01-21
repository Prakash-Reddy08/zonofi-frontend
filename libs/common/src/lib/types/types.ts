import { ValidationResult } from './interface';

export type ValidationRule = (
  value: string,
  error?: string
) => ValidationResult;

export type TemplateKeys =
  | 'invoice'
  | 'order_confirmed_seller'
  | 'order_submitted'
  | 'order_modified'
  | 'new_order_created'
  | 'payment_request_with_invoices'
  | 'payment_request_with_amount'
  | 'payment_confirmation'
  | 'invoice_list'
  | 'payment_received'
  | 'campaign'
  | 'media'
  | 'dispatch'
  | 'survey-form'
  | 'unknown'
  | 'contact';
