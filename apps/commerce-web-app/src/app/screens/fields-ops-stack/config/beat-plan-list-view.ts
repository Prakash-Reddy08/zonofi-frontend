import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const beatPlanListViewConfig: Record<any, ColumnConfig> = {
  date: {
    name: 'Date',
  },
  //   zone: {
  //     name: 'Zone',
  //   },
  route: {
    name: 'Route',
  },
  customer: {
    name: 'Customer',
    isComponent: true,
  },
  dynamicSegment: {
    name: 'Dynamic Segment',
    isComponent: true,
  },
  segment: {
    name: 'Segment',
  },
  teamMembers: {
    name: 'Team Members',
    isComponent: true,
  },
  actualVisitDate: {
    name: 'Actual Visit Date',
  },
  status: {
    name: 'Status',
  },
  reason: {
    name: 'Reason',
  },
  orders: {
    name: 'Orders',
    isComponent: true,
    isAdditional: true,
    isVisible: false,
  },
  payments: {
    name: 'Payments',
    isComponent: true,
    isAdditional: true,
    isVisible: false,
  },
};
