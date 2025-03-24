import { ColumnConfig, PrincipalPaymentsColumnKey } from '../../model';

type PrincipalPaymentsConfig = PrincipalPaymentsColumnKey | 'action';

export const principalPaymentsConfig: Record<
  PrincipalPaymentsConfig,
  ColumnConfig
> = {
  paymentId: {
    name: 'Payment Id',
    field: 'textWithImage',
    isHyperlink: true,
  },
  docType: {
    name: 'Doc Type',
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
  modeOfPayment: {
    name: 'Payment Mode',
  },
  amount: {
    name: 'Amount',
    sortField: 'amount',
  },
  status: {
    name: 'Status',
    isComponent: true,
  },
  action: {
    name: '',
    isComponent: true,
  },
};
