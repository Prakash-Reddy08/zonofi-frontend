import {
  createEntityAdapter,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit';
import { CustomerGroupModel } from './modal';
export const customerGroupAdapter = createEntityAdapter<CustomerGroupModel>({
  selectId: (customerGroup) => customerGroup.id,
});

console.log(customerGroupAdapter.getInitialState(), 'customerGroupAdapter');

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
});

export const {
  addCustomerGroups,
  getCustomerGroupSuccess,
  getCustomerGroupFailed,
} = customerGroupSlice.actions;

export default customerGroupSlice.reducer;
