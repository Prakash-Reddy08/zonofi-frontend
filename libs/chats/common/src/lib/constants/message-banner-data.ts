import i18next from 'i18next';
import { BannerData } from '@zonofi/common';

export const MESSAGE_BANNER_DATA: BannerData = {
  impression: {
    displayText: i18next.t('chats:IMPRESSION'),
    icon: 'Impression',
    color: '#164B68',
  },
  engaged: {
    displayText: i18next.t('chats:ENGAGED'),
    icon: 'Engaged',
    color: '#3F1B73',
  },
  order_draft: {
    displayText: i18next.t('chats:ORDERED_DRAFT'),
    icon: 'Ordered',
    color: '#135439',
  },
  order_submitted: {
    displayText: i18next.t('chats:ORDERED_SUBMITTED'),
    icon: 'Ordered',
    color: '#135439',
  },
  order_approved: {
    displayText: i18next.t('chats:ORDERED_ACCEPTED'),
    icon: 'Ordered',
    color: '#135439',
  },
};
