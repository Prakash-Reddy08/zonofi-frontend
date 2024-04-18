import { ColumnConfig, PrincipalPaymentsColumnKey } from '@zonofi/shared';

export const principalPaymentsConfig: Record<
  PrincipalPaymentsColumnKey,
  ColumnConfig
> = {
  paymentId: {
    name: 'Payment Id',
    field: 'textWithImage',
    isHyperlink: true,
  },
  paymentDate: { 
    name: 'Payment Date',
  },
  customerName: {
    name: 'Customer Name',
    field: 'avatarNameStatus',
  },
  typeOfPayment: {
    name: 'Type Of Payment',
  },
  amount: {
    name: 'Amount',
    sortField: 'amount',
  },
  status: {
    name: 'Status',
    isComponent: true,
  },
};
