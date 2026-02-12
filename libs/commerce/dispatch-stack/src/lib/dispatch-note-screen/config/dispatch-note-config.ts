import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const DispatchNoteConfig: Record<any, ColumnConfig> = {
  awbLrDocketNo: {
    name: 'AWB/LR/Docket No.',
    // field: 'NavigateLink',
    field: 'component',
  },
  date: {
    name: 'Dispatch Date',
    sortField: 'dispatchDate',
  },
  customer: {
    name: 'Customer',
    field: 'component',
  },
  transporter: {
    name: 'Transporter',
  },
  vehicleDetails: {
    name: 'Vehicle Details',
  },
  // status: {
  //   name: 'Status',
  // },
  // phone: {
  //   name: 'Phone Number',
  //   field: 'component',
  // },

  // deliveryDate: {
  //   name: 'Delivery Date',
  //   field: 'component',
  //   sortField: 'deliveryDate',
  // },
  // boxsWeight: {
  //   name: 'Boxes/Weight',
  // },
  download: {
    name: '',
    field: 'component',
  },
};
