import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const turnoverSchemeInvoicesConfig: Record<any, ColumnConfig> = {
  invoiceNumber: {
    name: 'Invoice Number',
    field: 'multiLine2',
  },
  status: {
    name: 'Status',
    field: 'component',
    isComponent: true,
  },
  seller: {
    name: 'Seller Name',
    field: 'component',
    isComponent: true,
  },
  buyerName: {
    name: 'Buyer Name',
  },
  invoicesAmount: {
    name: 'Invoices Amount',
    alignment: 'flex-end',
  },
  orderedSKUs: {
    name: 'Ordered SKUs',
    alignment: 'flex-end',
  },
  contributionSKUs: {
    name: 'Contribution SKUs',
    alignment: 'flex-end',
  },
  action: {
    name: 'Actions',
    alignment: 'center',
    field: 'component',
    isComponent: true,
  },
};
