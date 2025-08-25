import { ThreadTagListItem } from '@zonofi/seller-rtk-store';

export enum TabsCategories {
  Campaign = 'campaign',
  Order = 'order',
  All = 'all',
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
  [TabsCategories.All]: {
    [AllCategoryColumns.Campaign]: FilterCustomerData[];
    [AllCategoryColumns.Order]: FilterCustomerData[];
  };
  [TabsCategories.Campaign]: {
    [CampaignCategoryColumns.Sent]: FilterCustomerData[];
    [CampaignCategoryColumns.Seen]: FilterCustomerData[];
    [CampaignCategoryColumns.Engaged]: FilterCustomerData[];
    [CampaignCategoryColumns.Impression]: FilterCustomerData[];
    [CampaignCategoryColumns.Ordered]: FilterCustomerData[];
  };
  [TabsCategories.Order]: {
    [OrderCategoryColumns.Draft]: FilterCustomerData[];
    [OrderCategoryColumns.Submitted]: FilterCustomerData[];
    [OrderCategoryColumns.Accepted]: FilterCustomerData[];
    [OrderCategoryColumns.Billed]: FilterCustomerData[];
    [OrderCategoryColumns.Dispatched]: FilterCustomerData[];
  };
}
