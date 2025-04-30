import { Strings } from '@zonofi/common';
import { BannerData } from '../types';

export const MESSAGE_BANNER_DATA: BannerData = {
  impression: {
    displayText: Strings.IMPRESSION,
    icon: 'Impression',
    color: '#164B68',
  },
  engaged: {
    displayText: Strings.ENGAGED,
    icon: 'Engaged',
    color: '#3F1B73',
  },
  order_draft: {
    displayText: Strings.ORDERED_DRAFT,
    icon: 'Ordered',
    color: '#135439',
  },
  order_submitted: {
    displayText: Strings.ORDERED_SUBMITTED,
    icon: 'Ordered',
    color: '#135439',
  },
  order_approved: {
    displayText: Strings.ORDERED_ACCEPTED,
    icon: 'Ordered',
    color: '#135439',
  },
};
