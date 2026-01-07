import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const turnOverPendingConfig: Record<any, ColumnConfig> = {
  invoiceNumber: {
    name: 'Invoice Number',
    isComponent: true,
  },
  submittedBy: {
    name: 'Submitted by',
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
  distributorCfa: {
    name: 'Distributor/CFA',
    isComponent: true,
  },
  buyerName: {
    name: 'Buyer Name',
  },
  invoiceSkus: {
    name: 'Invoice SKUs',
    alignment: 'flex-end',
  },
  invoiceAmount: {
    name: 'Invoices Amount',
    alignment: 'flex-end',
  },
  // contributionSkus: {
  //   name: "Contribution SKU's",
  //   alignment: 'flex-start',
  // },
  // contributionAmount: {
  //   name: 'Contribution Amount',
  //   alignment: 'flex-end',
  // },
};
