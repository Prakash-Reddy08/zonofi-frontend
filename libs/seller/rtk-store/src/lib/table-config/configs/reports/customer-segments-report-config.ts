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
    isComponent: true,
  },
  totalOrders: {
    name: 'Total Orders',
  },
  totalPayments: {
    name: 'Total Payments',
  },
  outstandingAmount: {
    name: 'Outstanding Amount',
  },
  totalOrderValue: {
    name: 'Total Order Value',
  },
  totalPaymentsValue: {
    name: 'Total Payments Value',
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
