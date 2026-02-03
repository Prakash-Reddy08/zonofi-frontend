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
    sortField: 'totalInvoices',
  },
  invoicesAmount: {
    name: 'Invoices Amount',
    alignment: 'flex-end',
    sortField: 'invoicesAmount',
  },
  contributionSKUs: {
    name: 'Contribution SKUs',
    alignment: 'flex-end',
    sortField: 'contributionSKUs',
  },
  contributionAmount: {
    name: 'Contribution Amount',
    alignment: 'flex-end',
    sortField: 'contributionAmount',
  },
  slab: {
    name: 'Slab',
    field: 'component',
    isComponent: true,
  },
  action: {
    name: 'Actions',
    alignment: 'flex-end',
    isComponent: true,
  },
};
