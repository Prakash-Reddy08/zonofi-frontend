import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const importedOrderConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.no',
  },
  fileName: {
    name: 'File Name',
    field: 'NavigateLink',
  },
  uploadedDate: { name: 'Uploaded Date' },
  //   noOfCustomers: {
  //     name: 'No of Customers',
  //   },
  noOfRecords: {
    name: 'No of Records',
  },
  processed: {
    name: 'Processed',
  },
  notProcessed: {
    name: 'Not Processed',
  },
  failed: {
    name: 'Failed',
  },
  status: {
    name: 'Status',
    field: 'Component',
  },
};
