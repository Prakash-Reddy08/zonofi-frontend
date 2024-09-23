import { ColumnConfig, InvoiceReportColumnKey } from '../../model';

export const InvoiceReportConfig: Record<
  InvoiceReportColumnKey,
  ColumnConfig
> = {
  sNo: {
    name: 'S.No',
  },
  customerName: {
    name: 'Customer Name',
    sortField: 'customerName',
  },
  invoiceNumber: {
    name: 'Invoice Number',
    sortField: 'docNumber',
  },
  status: {
    name: 'Status',
  },
  invoiceDate: {
    name: 'Invoice Date',
    sortField: 'invoiceDate',
  },
  invoiceValue: {
    name: 'Invoice Value',
    sortField: 'totalValue',
  },
  dueDate: {
    name: 'Due Date',
    sortField: 'dueDate',
  },
  orderNumber: {
    name: 'Order Number',
  },
  orderValue: {
    name: 'Order value',
    sortField: 'orderValue',
  },
  numberOfSKUs: {
    name: 'Number of SKUs',
  },
  dispatchDocNumber: {
    name: 'Dispatch Doc Number',
  },
  dispacthDate: {
    name: 'Dispacth Date',
  },
  paymentID: {
    name: 'Payment ID',
  },
  amountPaid: {
    name: 'Amount Paid',
    sortField: 'amountPaid',
  },
};