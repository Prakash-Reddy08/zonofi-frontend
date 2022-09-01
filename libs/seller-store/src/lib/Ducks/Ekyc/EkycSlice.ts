import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { EkycPayload } from './Types';

// export const ekycAdapter = createEntityAdapter<EkycPayload>({
//   selectId: (ekyc: any) => ekyc.id
// });
const initialState = {};
const ekycSlice = createSlice({
  name: 'ekyc',
  initialState: initialState,
  reducers: {
    // addEkycItem: ekycAdapter.addOne,
    // addEkycItems: ekycAdapter.addMany,
    // updateEkycItem: ekycAdapter.upsertOne,
    // updateEkycItems: ekycAdapter.upsertMany,
    // removeEkycItem: ekycAdapter.removeOne,
    // removeEkycItems: ekycAdapter.removeMany,
    getEkycSuccess(state, action) {
      //ekycAdapter.setAll(state, action.payload.ekycDetails);
      state = action.payload.ekycDetails;
      return state;
    },
    getEkycFailed(state, action: PayloadAction<string>) {
      console.log('in get ekyc failure ', state, action);
    },
  },
});

export const {
  // getcataloguesFromServer,
  //updateEkycItem,
  getEkycSuccess,
  getEkycFailed,
} = ekycSlice.actions;

export default ekycSlice.reducer;
