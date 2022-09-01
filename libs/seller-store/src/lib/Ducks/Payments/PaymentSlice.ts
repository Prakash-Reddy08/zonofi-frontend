import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';

import { isWeb } from '../../../Common/Utils/config';
import {
  PaymentsTransactionsEntity,
  PaymentsTransactionsResponse,
} from './interfaces';

export const adapter = createEntityAdapter<PaymentsTransactionsEntity>({
  selectId: (payment) => payment.id,
});

const PaymentsTransactionsSlice = createSlice({
  name: 'paymentsTransactions',
  initialState: adapter.getInitialState(),
  reducers: {
    addPaymentsItem: adapter.addOne,
    addPaymentsItems: adapter.addMany,
    updatePaymentsItem: adapter.upsertOne,
    updatePaymentsItems: adapter.upsertMany,
    removePaymentsItem: adapter.removeOne,
    removePaymentsItems: adapter.removeMany,
    getPaymentsTransactionsSuccess(
      state,
      action: PayloadAction<PaymentsTransactionsResponse>,
    ) {
      if (isWeb()) {
        adapter.setAll(state, action.payload.payments);
      } else {
        if (action.payload.pageNo === 1) {
          adapter.setAll(state, action.payload.payments);
        } else {
          adapter.upsertMany(state, action.payload.payments);
        }
      }
      return state;
    },
    getPaymentsTransactionsFailed(state, action: PayloadAction<string>) {
      console.log('in get event failure ', state, action);
    },
  },
});

export const {
  getPaymentsTransactionsSuccess,
  getPaymentsTransactionsFailed,
  addPaymentsItem,
} = PaymentsTransactionsSlice.actions;

export default PaymentsTransactionsSlice.reducer;
