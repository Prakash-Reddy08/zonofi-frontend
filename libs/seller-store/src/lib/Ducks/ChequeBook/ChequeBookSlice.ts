import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { ChequeBookPayload } from './Types';
import { isWeb } from '../../../Common/Utils/config';

interface State {
  isLoading: boolean;
}

const initialState: State = {
  isLoading: false,
};

export const adapter = createEntityAdapter<ChequeBookPayload>({
  selectId: (chequeBookItem) => chequeBookItem.id,
});

const chequeBookSlice = createSlice({
  name: 'chequeBookItem',
  initialState: adapter.getInitialState(initialState),
  reducers: {
    addChequeBookItem: adapter.addOne,
    addChequeBookItems: adapter.addMany,
    updateChequeBookItem: adapter.upsertOne,
    updateChequeBookItems: adapter.upsertMany,
    removeChequeBookItem: adapter.removeOne,
    removeChequeBookItems: adapter.removeMany,
    getChequeBookSuccess(state, action: PayloadAction<any>) {
      console.log('state in get 21319847983264', state, action.payload);
      if (isWeb()) {
        adapter.setAll(state, action.payload.chequeBookItems);
      } else {
        if (action.payload.pageNo === 1) {
          adapter.setAll(state, action.payload.chequeBookItems.records);
        } else {
          adapter.upsertMany(state, action.payload.chequeBookItems.records);
        }
      }
      return state;
    },
    getChequeBookFailed(state, action: PayloadAction<string>) {
      console.log('in get event failure ', state, action);
    },
  },
});

export const {
  addChequeBookItems,
  // getcataloguesFromServer,
  getChequeBookSuccess,
  getChequeBookFailed,
} = chequeBookSlice.actions;

export default chequeBookSlice.reducer;
