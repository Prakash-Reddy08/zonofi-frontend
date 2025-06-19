import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const beatRouteDetailsConfig: Record<any, ColumnConfig> = {
  date: {
    name: 'Date',
  },
  day: {
    name: 'Day',
  },

  route: {
    name: 'Route',
  },
  type: {
    name: 'Type',
  },
  actions: {
    name: 'Actions',
    alignment: 'flex-end',
  },
};
