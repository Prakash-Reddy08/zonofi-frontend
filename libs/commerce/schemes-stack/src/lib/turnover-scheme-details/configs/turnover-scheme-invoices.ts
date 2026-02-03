import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const turnoverSchemeInvoicesConfig: Record<any, ColumnConfig> = {
  invoiceNumber: {
    name: 'Invoice Number',
    isComponent: true,
  },
  status: {
    name: 'Status',
    field: 'component',
    isComponent: true,
  },
  validationStatus: {
    name: 'Validation Status',
    field: 'component',
    isComponent: true,
  },
  seller: {
    name: 'Distributor/CFA',
    field: 'component',
    isComponent: true,
  },
  buyerName: {
    name: 'Customer',
  },
  invoicesAmount: {
    name: 'Invoices Amount',
    alignment: 'flex-end',
    sortField: 'invoicesAmount',
  },
  orderedSKUs: {
    name: 'Ordered SKUs',
    alignment: 'flex-end',
    sortField: 'orderedSKUs',
  },
  contributionSKUs: {
    name: 'Contribution SKUs',
    alignment: 'flex-end',
    sortField: 'contributionSKUs',
  },
  action: {
    name: 'Actions',
    alignment: 'flex-end',
    isComponent: true,
  },
};
