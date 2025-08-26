import { ThreadTagListItem } from '@zonofi/seller-rtk-store';

export enum TabsCategories {
  Conversation = 'conversation',
  Sales = 'sales',
  Marketing = 'marketing',
}

export enum AllCategoryColumns {
  Campaign = 'campaign',
  Order = 'order',
}
export enum CampaignCategoryColumns {
  Sent = 'sent',
  Seen = 'seen',
  Impression = 'impression',
  Engaged = 'engaged',
  Ordered = 'ordered',
}

export enum OrderCategoryColumns {
  Draft = 'draft',
  Submitted = 'submitted',
  Accepted = 'accepted',
  Billed = 'billed',
  Dispatched = 'dispatched',
}
export type LifeCycleState =
  | 'draft'
  | 'submitted'
  | 'accepted'
  | 'billed'
  | 'dispatched'
  | 'sent'
  | 'seen'
  | 'impression'
  | 'engaged'
  | 'ordered';
export interface FilterCustomerData {
  customerName: string;
  customerId: string;
  threadTags?: ThreadTagListItem[];
  lifeCycleState: LifeCycleState;
  lastActivity?: string;
  updatedOn?: string;
  price?: string;
  quantity?: string;
  text: string;
}
export interface FilterCategoryData {
  [TabsCategories.Sales]: Record<string, any>;
  [TabsCategories.Marketing]: Record<string, any>;
  [TabsCategories.Conversation]: Record<string, any>;
}
