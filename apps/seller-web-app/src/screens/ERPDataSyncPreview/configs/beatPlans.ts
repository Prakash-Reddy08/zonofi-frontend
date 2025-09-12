import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncBeatPlanConfig: Record<any, ColumnConfig> = {
  checkBox: {
    name: '',
    field: 'checkbox',
    isCheckboxField: true,
  },
  teamMember: {
    name: 'Team Member',
    field: 'component',
  },
  startDate: { name: 'Start Date' },
  endDate: { name: 'End Date' },
  scheduleDate: { name: 'Schedule Date' },
  type: { name: 'Type' },
  customers: { name: 'Customers', field: 'component' },
  routes: { name: 'Routes', field: 'component' },
  taskStatus: { name: 'Task Status', field: 'component' },
  reason: { name: 'Reason', field: 'component' },
  mappingStatus: { name: 'Mapping Status', field: 'component' },
};
