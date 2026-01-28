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
    name: 'Invoice Amount',
    alignment: 'flex-end',
  },
  contributionAmount: {
    name: 'Contribution Amount',
    alignment: 'flex-end',
  },
  contributionSkus: {
    name: 'Contribution SKUs',
    alignment: 'flex-end',
  },
  taxableValue: {
    name: 'Taxable Value',
    alignment: 'flex-end',
    isVisible: false,
    isAdditional: true,
  },
  gst_percentage: {
    name: 'GST Percentage',
    alignment: 'flex-end',
    isVisible: false,
    isAdditional: true,
  },
  gst_amount: {
    name: 'GST Amount',
    alignment: 'flex-end',
    isVisible: false,
    isAdditional: true,
  },
  discount: {
    name: 'Discount',
    alignment: 'flex-end',
    isVisible: false,
    isAdditional: true,
  },
  secondary_discount: {
    name: 'Secondary Discount',
    alignment: 'flex-end',
    isVisible: false,
    isAdditional: true,
  },
  cumulative_discount: {
    name: 'Cumulative Discount',
    alignment: 'flex-end',
    isVisible: false,
    isAdditional: true,
  },
  discount_amount: {
    name: 'Discount Amount',
    alignment: 'flex-end',
    isVisible: false,
    isAdditional: true,
  },
  cess: {
    name: 'CESS',
    alignment: 'flex-end',
    isVisible: false,
    isAdditional: true,
  },
  approved_rejected_by: {
    name: 'Approved/Rejected By',
    isVisible: false,
    isAdditional: true,
  },
  remarks: {
    name: 'Remarks',
  },
};
