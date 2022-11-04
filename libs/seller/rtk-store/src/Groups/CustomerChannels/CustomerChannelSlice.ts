import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { CustomerChannelPayload } from './Types';

export const customerChannelAdapter =
  createEntityAdapter<CustomerChannelPayload>({
    selectId: (customerChannel) => customerChannel.customerGroupId,
  });

export const customerChannelSlice = createSlice({
  name: 'CustomerGroup',
  initialState: customerChannelAdapter.getInitialState(),
  reducers: {
    addCustomerChannel: customerChannelAdapter.addOne,
    updateChannelGroup: customerChannelAdapter.upsertOne,
    getCustomerChannelSuccess(state, action: PayloadAction<any>) {
      customerChannelAdapter.setAll(state, action.payload.customerGroups);
      return state;
    },
    getCustomerChannelFailed(state, action: PayloadAction<string>) {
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
  addCustomerChannel,
  getCustomerChannelSuccess,
  getCustomerChannelFailed,
  updateChannelGroup,
} = customerChannelSlice.actions;

export default customerChannelSlice.reducer;
