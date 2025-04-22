import { TrackEventType } from '@zonofi/seller-rtk-store';
import { Strings } from '../../constants';
import { CampaignActionsKeys, CampaignTabOptions } from '../../types';

export const HEADER_TAB_CONFIG = [
  {
    id: CampaignTabOptions.CUSTOMERS,
    title: Strings.CUSTOMERS,
    isSelected: true,
    eventType: TrackEventType.VIEW_CUSTOMERS,
  },
  {
    id: CampaignTabOptions.PRODUCTS,
    title: Strings.PRODUCTS,
    isSelected: false,
    eventType: TrackEventType.CAMPAIGN_PRODUCT_LIST,
  },
  {
    id: CampaignTabOptions.DETAILS,
    title: Strings.DETAILS,
    isSelected: false,
    eventType: TrackEventType.CAMPAIGN_DETAILS,
  },
];

export const fromPromotionsteps = [
  { id: 1, label: CampaignActionsKeys.EDIT_TEMPLATE },
  { id: 2, label: CampaignActionsKeys.CAMPAIGN },
  { id: 3, label: CampaignActionsKeys.PRODUCTS },
  { id: 4, label: CampaignActionsKeys.CUSTOMERS },
  { id: 5, label: CampaignActionsKeys.REVIEW },
];

export const fromThreadsteps = [
  { id: 1, label: CampaignActionsKeys.EDIT_TEMPLATE },
  { id: 2, label: CampaignActionsKeys.CAMPAIGN },
  { id: 3, label: CampaignActionsKeys.PRODUCTS },
  { id: 4, label: CampaignActionsKeys.REVIEW },
];
