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
  },
  invoiceAmount: {
    name: 'Invoice Amount',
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
