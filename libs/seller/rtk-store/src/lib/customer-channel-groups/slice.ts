import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { CustomerChannelGroupModel } from '../../lib';

export const customerChannelAdapter =
  createEntityAdapter<CustomerChannelGroupModel>({
    selectId: (customerChannel) => customerChannel.customerGroupId,
  });

export const customerChannelGroupsSlice = createSlice({
  name: 'CustomerChannelGroups',
  initialState: customerChannelAdapter.getInitialState(),
  reducers: {
    addCustomerChannel: customerChannelAdapter.addOne,
    updateChannelGroup: customerChannelAdapter.upsertOne,
    addCustomerChannelGroups(
      state,
      action: PayloadAction<CustomerChannelGroupModel[]>
    ) {
      customerChannelAdapter.setAll(state, action.payload);
      return state;
    },
    getCustomerChannelFailed(state, action: PayloadAction<string>) {
      console.log('in get customer group failure ', state, action);
    },
  },
});

export const {
  addCustomerChannel,
  addCustomerChannelGroups,
  getCustomerChannelFailed,
  updateChannelGroup,
} = customerChannelGroupsSlice.actions;

export default customerChannelGroupsSlice.reducer;
