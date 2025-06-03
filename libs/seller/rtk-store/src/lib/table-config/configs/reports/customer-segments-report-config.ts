import { ColumnConfig, CustomerSegmentColumnKey } from '../../model';

export const CustomerSegmentsReportConfig: Record<
  CustomerSegmentColumnKey,
  ColumnConfig
> = {
  sNo: {
    name: 'S. No',
  },
  customerNameWithAvatar: {
    name: 'Customer Name',
    field: 'avatarNameStatus',
  },
  totalOrderValue: {
    name: 'Total Order Value',
  },
  avgOrderValue: {
    name: 'Avg Order Value',
  },
  avgItemsPerOrder: {
    name: 'Avg Items Per Order',
  },
  totalInvoiceValue: {
    name: 'Total Invoice Value',
  },
  avgInvoiceValue: {
    name: 'Avg Invoice Value',
  },
  dueDate: {
    name: 'Due Date',
    isVisible: false,
  },
  noOfSkus: {
    name: "Number of SKU's",
  },
  dispatchDocNumber: {
    name: 'Dispatch Doc Number',
    isVisible: false,
  },
  dispatchDate: {
    name: 'Dispatch Date',
    isVisible: false,
  },
};
