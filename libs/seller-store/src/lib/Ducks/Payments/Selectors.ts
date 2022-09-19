import { adapter } from './PaymentSlice';
import { store } from '../../root/ReduxStore';

type RootState = ReturnType<typeof store.getState>;

export const selectors = adapter.getSelectors<RootState>(
  (state) => state.paymentsTransactions
);

export const nativeSelectors = adapter.getSelectors();

const getStore = () => store.getState().paymentsData.paymentsTransactions;
// .paymentInvoiceData.invoices;

export const getPaymentsTransactionsRecords = (state = getStore()) =>
  nativeSelectors.selectAll(state);

export const getPaymentsTransactionsRecordIds = (state = getStore()) =>
  nativeSelectors.selectIds(state);

export const getPaymentsTransactionsRecordById = (id, state = getStore()) =>
  nativeSelectors.selectById(state, id);

export const getPaymentsTransactionsRecordsCount = (state = getStore()) =>
  nativeSelectors.selectTotal(state);

export const isLoading = (state = getStore()) => state.isLoading;

// export const getChequeBookGroupBy = ({cheque = getStore()}) => {
//   const chequeItems = getChequeBookItems(cheque);
//   return chequeItems;
// };
