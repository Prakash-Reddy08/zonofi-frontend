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
    sortField: 'totalInvoices',
  },
  totalInvoicesAmount: {
    name: 'Total Invoices Amount',
    alignment: 'flex-end',
    sortField: 'totalInvoicesAmount',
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
    isComponent: true,
  },
  action: {
    name: 'Actions',
    alignment: 'flex-end',
    isComponent: true,
  },
};
