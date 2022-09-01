import moment from 'moment';
import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import {LedgerPayload} from './Types';
import {isWeb} from '../../../Common/Utils/config';

export const ledgerAdapter = createEntityAdapter<LedgerPayload>({
  selectId: (ledgerItem) => ledgerItem.id,
});

const ledgerSlice = createSlice({
  name: 'ledgerItem',
  initialState: ledgerAdapter.getInitialState(),
  reducers: {
    addLedgerItem: ledgerAdapter.addOne,
    addLedgerItems: ledgerAdapter.addMany,
    updateLedgerItem: ledgerAdapter.upsertOne,
    updateLedgerItems: ledgerAdapter.upsertMany,
    removeLedgerItem: ledgerAdapter.removeOne,
    removeLedgerItems: ledgerAdapter.removeMany,
    getLedgerSuccess(state, action: PayloadAction<any>) {
      console.log('state in get 21319847983264', action.payload.pageNo);
      if (isWeb()) {
        ledgerAdapter.setAll(state, action.payload.ledgerItems);
      } else {
        if (action.payload.pageNo === 1) {
          ledgerAdapter.setAll(state, action.payload.ledgerItems);
        } else {
          ledgerAdapter.upsertMany(state, action.payload.ledgerItems);
        }
      }
      return state;
    },
    getLedgerFailed(state, action: PayloadAction<string>) {
      console.log('in get event failure ', state, action);
    },
  },
  extraReducers: {
    // [(getEventsFromServer.pending as unknown) as string]: (state) => {
    //   state.isLoading = true;
    // },
    // [(getEventsFromServer.fulfilled as unknown) as string]: (state, action) => {
    //   state.isLoading = false;
    //   if (action?.payload) {
    //     eventsAdapter.upsertMany(state, action.payload);
    //   }
    // },
    // [(getEventsFromServer.rejected as unknown) as string]: (state) => {
    //   state.isLoading = false;
    //   AlertMessage('Network failure!', 'Events could not be fetched');
    // },
  },
});

export const {
  addLedgerItems,
  // getcataloguesFromServer,
  getLedgerSuccess,
  getLedgerFailed,
} = ledgerSlice.actions;

export default ledgerSlice.reducer;
