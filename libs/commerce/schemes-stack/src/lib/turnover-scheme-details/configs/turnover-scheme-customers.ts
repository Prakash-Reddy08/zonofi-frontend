import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const turnoverSchemeCustomerConfig: Record<any, ColumnConfig> = {
  customerName: {
    name: 'Customer Name',
    field: 'component',
    isComponent: true,
  },
  totalInvoices: {
    name: 'Total Invoices',
    alignment: 'flex-end',
  },
  invoicesAmount: {
    name: 'Invoices Amount',
    alignment: 'flex-end',
  },
  contributionSKUs: {
    name: 'Contribution SKUs',
    alignment: 'flex-end',
  },
  contributionAmount: {
    name: 'Contribution Amount',
    alignment: 'flex-end',
  },
  slab: {
    name: 'Slab',
    field: 'component',
    isComponent: true,
  },
  action: {
    name: 'Actions',
    alignment: 'flex-end',
    field: 'component',
    isComponent: true,
  },
};
