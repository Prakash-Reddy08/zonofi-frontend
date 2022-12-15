import {
    createEntityAdapter,
    createSlice,
    PayloadAction,
  } from '@reduxjs/toolkit';
import { CustomerGroupModel } from '../../lib';
  export const customerGroupAdapter = createEntityAdapter<CustomerGroupModel>({
    selectId: (customerGroup) => customerGroup.id,
  });
  
  export const customerGroupSlice = createSlice({
    name: 'CustomerGroup',
    initialState: customerGroupAdapter.getInitialState(),
    reducers: {
      addCustomerGroups: customerGroupAdapter.addMany,
      getCustomerGroupSuccess(state, action: PayloadAction<any>) {
        customerGroupAdapter.setAll(state, action.payload.customerGroups);
        return state;
      },
      getCustomerGroupFailed(state, action: PayloadAction<string>) {
        console.log('in get customer group failure ', state, action);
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
    addCustomerGroups,
    getCustomerGroupSuccess,
    getCustomerGroupFailed,
  } = customerGroupSlice.actions;
  
  export default customerGroupSlice.reducer;
  
  