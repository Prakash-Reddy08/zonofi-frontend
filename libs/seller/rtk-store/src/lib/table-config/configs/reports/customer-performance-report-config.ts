import { ColumnConfig, CustomerPerformanceReportColumnKey } from '../../model';

export const CustomerPerformanceReportConfig: Record<
  CustomerPerformanceReportColumnKey,
  ColumnConfig
> = {
  sNo: {
    name: 'S.NO',
  },
  customerName: {
    name: 'Customer Name',
  },
  noOfOrders: {
    name: 'Number of Orders',
  },
  orderValue: {
    name: 'Order value',
  },
  totalOrders: {
    name: 'Total Orders',
  },
  noOfInvoices: {
    name: 'Number of Invoices',
  },
  invoicesValue: {
    name: 'Invoices Value',
  },
  totalPendingInvoices: {
    name: 'Total Pending Invoices',
  },
  pendingInvoicesValue: {
    name: 'Pending invoices Value',
  },
  creditLimit: {
    name: 'Credit Limit',
  },
  totalOutstanding: {
    name: 'Total Outstanding',
  },
  state: {
    name: 'State',
  },
  district: {
    name: 'District',
  },
  pincode: {
    name: 'Pincode',
  },
};
