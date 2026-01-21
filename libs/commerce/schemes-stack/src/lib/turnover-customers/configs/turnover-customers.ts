import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const turnOverCustomerConfig: Record<any, ColumnConfig> = {
  customerName: {
    name: 'Customer Name',
    isComponent: true,
  },
  totalInvoices: {
    name: 'Total Invoices',
    alignment: 'flex-end',
  },
  totalInvoicesAmount: {
    name: 'Total Invoices Amount',
    alignment: 'flex-end',
  },
  schemeSKUs: {
    name: 'Scheme SKUs',
    alignment: 'flex-end',
  },
  contributionAmount: {
    name: 'Contribution Amount',
    alignment: 'flex-end',
  },
  appliedSchemes: {
    name: 'Applied Schemes',
    alignment: 'flex-end',
  },
  action: {
    name: 'Actions',
    alignment: 'flex-end',
    isComponent: true,
  },
};
