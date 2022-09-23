import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { Contact } from './Types';

export const contactsAdapter = createEntityAdapter<Contact>({
  // Keep the "all IDs" array sorted based on book titles
  selectId: (contact) => contact.id,
  // sortComparer: (a, b) =>
  //   b.transactionDate.toString().localeCompare(a.transactionDate.toString()),
});

const contactsSlice = createSlice({
  name: 'contacts',
  initialState: contactsAdapter.getInitialState(),
  reducers: {
    addContact: contactsAdapter.addOne,
    addContacts: contactsAdapter.addMany,
    updateContact: contactsAdapter.upsertOne,
    updateContacts: contactsAdapter.upsertMany,
    replaceContacts: contactsAdapter.setAll,
    getContactsSuccess(state, action: PayloadAction<any>) {
      console.log('in get contacts success', state, action);
      contactsAdapter.setAll(state, action.payload.contacts);
      console.log('state', state);
      return state;
    },
    getContactsFailed(state, action: PayloadAction<string>) {
      console.log('in get contacts failure failure', state, action);
    },
  },
  // extraReducers: {
  //   [getOrders.fulfilled.type]: (state, action) => {
  //     console.log('in get orders success', state, getOrders.fulfilled);
  //     let {data} = action.payload;
  //     let {orders} = data;
  //     // let userAttributeCounts = data.stats;
  //     // Object.entries(data.stats).forEach(([key, value]) => {
  //     //   userAttributeCounts[key] = value;
  //     // });
  //     // let userAttributes = {
  //     //   userId: response.data.userId,
  //     //   counts: userAttributeCounts,
  //     // };
  //     ordersAdapter.upsertMany(state, data);
  //     console.log('state in geOr');
  //     return state;
  //   },
  //   [getOrders.pending.type]: (state, action) => {
  //     console.log('in get Orders pending', 1);
  //   },
  //   [getOrders.rejected.type]: (state, action) => {
  //     console.log('in get Orders failure', 1);
  //   },
  // },
});

export const {
  addContact,
  addContacts,
  updateContact,
  updateContacts,
  replaceContacts,
  // getcataloguesFromServer,
  getContactsSuccess,
  getContactsFailed,
} = contactsSlice.actions;

export default contactsSlice.reducer;
