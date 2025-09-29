import { TemplateKeys } from '@zonofi/common';

export type ThreadInfo =
  | undefined
  | { threadId: string; timetoken: string; latestMessageTimeToken: string };

export type TemplateButtonKeys =
  | 'view_order'
  | 'upload_invoice'
  | 'view_campaign'
  | 'create_order'
  | 'view_invoice'
  | 'download_invoice'
  | 'accept_payment'
  | 'reject_payment'
  | 'review_invoice'
  | 'view_dispatch'
  | 'view_survey_response';

export type TemplateButtonsMapType = Record<TemplateKeys, TemplateButtonKeys[]>;
