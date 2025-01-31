import { BannerProps } from './interface';

export type ThreadInfo =
  | undefined
  | { threadId: string; timetoken: string; latestMessageTimeToken: string };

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
  | 'unknown';

export type TemplateButtonKeys =
  | 'view_order'
  | 'upload_invoice'
  | 'view_campaign'
  | 'create_order'
  | 'view_invoice'
  | 'download_invoice'
  | 'accept_payment'
  | 'confirm_payment'
  | 'reject_payment'
  | 'review_invoice'
  | 'view_dispatch';

export type ChannelCustomType =
  | 'customerthread'
  | 'groupthread'
  | 'issuethread'
  | 'all';

export type BannerTypeKeys =
  | 'impression'
  | 'engaged'
  | 'order_draft'
  | 'order_submitted'
  | 'order_approved';

export type BannerData = Record<BannerTypeKeys, BannerProps>;
