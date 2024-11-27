import { ChatActionViewCampaignColumnKey, ColumnConfig } from '../../model';

export const chatActionViewCampaignsConfig: Record<
  ChatActionViewCampaignColumnKey,
  ColumnConfig
> = {
  campaignName: {
    name: 'Campaign Name',
    field: 'component',
  },
  type: {
    name: 'Type',
  },
  view: {
     name: 'View'
  },
  createdDate: {
    name: 'Created Date',
    alignment: 'flex-start',
  },
  products: { name: 'Products', alignment: 'flex-start' },
  action: {
    name: '',
    alignment: 'flex-end',
    field: 'component',
  },
};
