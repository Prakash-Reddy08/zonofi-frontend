import { ColumnConfig, ZoeyPendingInvoiceColumnKey } from '@zonofi/shared';

export const zoeyPendingInvoiceConfig: Record<
  ZoeyPendingInvoiceColumnKey,
  ColumnConfig
> = {
  customerName: {
    name: 'Customer Name',
  },
  totalInvoices: {
    name: 'Total Invoices',
  },
  outstandingAmt: {
    name: 'Outstanding Amount',
  },
};
