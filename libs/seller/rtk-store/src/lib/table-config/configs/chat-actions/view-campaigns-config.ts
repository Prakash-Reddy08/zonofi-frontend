import { ChatActionViewCampaignColumnKey, ColumnConfig } from '../../model';

export const chatActionViewCampaignsConfig: Record<
  ChatActionViewCampaignColumnKey,
  ColumnConfig
> = {
  campaignName: {
    name: 'Campaign Name',
  },
  createdDate: {
    name: 'Created Date',
  },
  products: { name: 'Products' },
  action: {
    name: '',
    alignment: 'flex-end',
    field: 'component',
  },
};
