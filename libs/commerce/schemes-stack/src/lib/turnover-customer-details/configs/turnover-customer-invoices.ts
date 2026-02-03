import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const turnoverCustomerInvoicesConfig: Record<any, ColumnConfig> = {
  invoiceNumber: {
    name: 'Invoice Number',
    isComponent: true,
  },
  status: {
    name: 'Status',
    isComponent: true,
  },
  validationStatus: {
    name: 'Validation Status',
    isComponent: true,
  },
  appliedScheme: {
    name: 'Applied Schemes',
    isComponent: true,
  },
  invoiceSKUs: {
    name: 'Invoice SKUs',
    alignment: 'flex-end',
    sortField: 'invoiceSKUs',
  },
  invoiceAmount: {
    name: 'Invoice Amount',
    alignment: 'flex-end',
    sortField: 'invoiceAmount',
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
  submittedBy: {
    name: 'Submitted by',
    isComponent: true,
  },
  action: {
    name: 'Actions',
    alignment: 'flex-end',
    isComponent: true,
  },
};
