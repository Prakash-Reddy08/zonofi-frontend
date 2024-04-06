import { ColumnConfig, CustomerPaymentsColumnKey } from '@zonofi/shared';


export const customerPaymentsConfig: Record<
CustomerPaymentsColumnKey,
  ColumnConfig
> = {
  createdDate: { 
  name: 'Created Date'
  },
  paymentId: {
    name: 'Payment Id'
  },
  typeOfPayment: {
    name: 'Type Of Payment'
  },
  amount: {
    name: 'Amount',
    sortField: 'amount'
  },
  status: {
    name: 'Status',
    isComponent: true
  }
};
