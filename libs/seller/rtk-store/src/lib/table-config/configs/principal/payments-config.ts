import { ColumnConfig, PrincipalPaymentsColumnKey } from '@zonofi/shared';

export const principalPaymentsConfig: Record<
  PrincipalPaymentsColumnKey,
  ColumnConfig
> = {
  createdDate: {
    name: 'Created Date',
  },
  paymentId: {
    name: 'Payment Id',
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
