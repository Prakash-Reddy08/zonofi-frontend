import { ColumnConfig, PrincipalPaymentsColumnKey } from '../../model';

type PrincipalPaymentsConfig = PrincipalPaymentsColumnKey | 'action' |'utr' | 'InstrumentNo' | 'referenceTransactionNumber';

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
  utr:{
    name: 'UTR',
  },
  status: {
    name: 'Status',
    isComponent: true,
  },
  paymentDate: {
    name: 'Payment Date',
  },
  customerName: {
    name: 'Customer Name',
    field: 'avatarNameStatus',
  },
  // typeOfPayment: {
  //   name: 'Type Of Payment',
  // },
  modeOfPayment: {
    name: 'Payment Mode',
  },
  amount: {
    name: 'Amount',
    sortField: 'amount',
  },
  action: {
    name: '',
    isComponent: true,
  },
  InstrumentNo: {
    name: 'Instrument No',
    isVisible: false,
    isAdditional: true,
  },
  referenceTransactionNumber: {
    name: 'Reference TransactionNumber',
    isVisible: false,
    isAdditional: true,
  },
};
