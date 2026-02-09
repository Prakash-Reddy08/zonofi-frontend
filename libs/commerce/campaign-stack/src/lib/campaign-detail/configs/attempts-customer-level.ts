import { ColumnConfig } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';

export const attemptsCustomerLevelList: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
  },
  addedDate: {
    name: 'Added Date',
    isComponent: true,
  },
  //   customerCode: {
  //     name: 'Customer Code',
  //   },
  customerName: {
    name: 'Customer Name',
    field: 'avatarNameStatus',
  },
  schedule: {
    name: 'Scheduled From - To',
  },
  sent: {
    name: 'Sent',
    icon: SHARED_SVGS.RightBlue,
  },
  impressions: {
    name: 'Impressions',
    icon: SHARED_SVGS.ViewIcon,
  },
  engaged: {
    name: 'Engaged',
    icon: SHARED_SVGS.Click,
  },
  ordered: {
    name: 'Ordered',
    icon: SHARED_SVGS.OrderIcon_,
  },
};
