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
    headerExtra: {
      type: 'info',
      details: "The voucher number from your erp like Tally and upi app's transaction id will be available here",
      title: 'payment Id',
    },
  },
  docType: {
    name: 'Doc Type',
  },
  utr:{
    name: 'UTR',
    headerExtra: {
      type: 'info',
      details: "The bank reference number or UPI transaction id will be available here",
      title: 'UTR',
    },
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
  action: {
    name: '',
    isComponent: true,
  },
 
};
