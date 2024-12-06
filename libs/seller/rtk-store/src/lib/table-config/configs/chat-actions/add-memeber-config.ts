import { RouteActionAddMembersToChannelKey, ColumnConfig } from '../../model';

export const routeActionAddMembersToChannel: Record<
  RouteActionAddMembersToChannelKey,
  ColumnConfig
> = {
  customerName: {
    name: 'Customer Name',
    field: 'component',
  },
  location: {
    name: 'Location',
    field: 'component',
  },
  action: {
    name: '',
    alignment: 'flex-end',
    field: 'component',
  },
};
