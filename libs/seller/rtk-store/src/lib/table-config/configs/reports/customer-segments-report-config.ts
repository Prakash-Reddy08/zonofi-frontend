import { ColumnConfig, CustomerSegmentColumnKey } from '../../model';

export const CustomerSegmentsReportConfig: Record<
  CustomerSegmentColumnKey,
  ColumnConfig
> = {
  sNo: {
    name: 'S. No',
  },
  customerName: {
    name: 'Customer Name',
    isComponent: true,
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
    name: 'Total Invocie Value',
  },
  avgInvoiceValue: {
    name: 'Avg Invoice Value',
  },
  dueDate: {
    name: 'Due Date',
  },
  noOfSkus: {
    name: "Number of SKU's",
  },
  dispatchDocNumber: {
    name: 'Dispatch Doc Number',
  },
  dispatchDate: {
    name: 'Dispatch Date',
  },
};
