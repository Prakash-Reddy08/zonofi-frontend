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
    alignment: 'flex-end',
  },
  orderValue: {
    name: 'Order value',
    alignment: 'flex-end',
  },
  noOfInvoices: {
    name: 'Number of Invoices',
    alignment: 'flex-end',
  },
  invoicesValue: {
    name: 'Invoices Value',
    alignment: 'flex-end',
  },
  totalPendingInvoices: {
    name: 'Total Pending Invoices',
    alignment: 'flex-end',
  },
  pendingInvoicesValue: {
    name: 'Pending invoices Value',
    alignment: 'flex-end',
  },
  creditLimit: {
    name: 'Credit Limit',
  },
  totalOutstandingAmount: {
    name: 'Total Outstanding',
    alignment: 'flex-end',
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
