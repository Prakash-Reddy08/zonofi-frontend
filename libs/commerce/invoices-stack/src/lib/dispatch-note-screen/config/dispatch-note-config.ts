import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const DispatchNoteConfig: Record<any, ColumnConfig> = {
  awbLrDocketNo: {
    name: 'AWB/LR/Docket No.',
    field: 'NavigateLink',
  },
  date: {
    name: 'Date',
    sortField: 'dispatchDate',
  },
  transporter: {
    name: 'Transporter',
  },
  status: {
    name: 'Status',
  },
  phone: {
    name: 'Phone Number',
    field: 'component',
  },
  customer: {
    name: 'Customer',
    field: 'component',
  },
  deliveryDate: {
    name: 'Delivery Date',
    field: 'component',
    sortField: 'deliveryDate',
  },
  boxsWeight: {
    name: 'Boxes/Weight',
  },
  download: {
    name: '',
    field: 'component',
  },
};
