import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const turnoverCustomerSchemesConfig: Record<any, ColumnConfig> = {
  schemeNameCode: {
    name: 'Scheme Name & Code',
    isComponent: true,
  },
  schemeValidity: {
    name: 'Scheme Validity',
    isComponent: true,
  },
  status: {
    name: 'Status',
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
    isComponent: true,
  },
  action: {
    name: 'Actions',
    alignment: 'flex-end',
    isComponent: true,
  },
};
