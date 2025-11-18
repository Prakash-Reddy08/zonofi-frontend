import { ColumnConfig } from '@zonofi/seller-rtk-store';
export const ERPDataSyncDispatchInboundConfig: Record<any, ColumnConfig> = {
  updateData: {
    name: '',
    field: 'component',
  },
  docNumber: {
    name: 'Dispatch Document Number',
  },
  dispatchDate: {
    name: 'Dispatch Date',
  },
  customerName: {
    name: 'Customer Name',
  },
  transporterName: {
    name: 'Transporter Name',
  },
  mappingStatus: {
    name: 'Mapping Status',
    isComponent: true,
  },
  reason: {
    name: 'Reason',
    field: 'component',
  },
  taskStatus: {
    name: 'Task Status',
  },
};
