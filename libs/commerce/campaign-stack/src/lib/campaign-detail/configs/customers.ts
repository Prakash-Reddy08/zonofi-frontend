import { ColumnConfig } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';

export const customersList: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
    isCheckboxField: true,
    field: 'checkboxNavigate',
  },
  customerCode: {
    name: 'Customer Code',
  },
  customerName: {
    name: 'Customer Name',
    field: 'avatarNameStatus',
  },
  sent: {
    name: 'Sent',
    icon: SHARED_SVGS.RightBlue
  },
  impressions: {
    name: 'Impressions',
    icon: SHARED_SVGS.ViewIcon
  },
  engaged: {
    name: 'Engaged',
    icon: SHARED_SVGS.Click
  },
  ordered: {
    name: 'Ordered',
    icon:  SHARED_SVGS.OrderIcon_
  },
  roi: {
    name: 'ROI',
    icon:  SHARED_SVGS.Roi
  },
  actions: {
    name: 'Actions',
    isComponent: true
  }
};
