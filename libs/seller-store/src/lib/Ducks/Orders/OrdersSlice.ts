import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from 'State/ReduxStore';
import { Order, OrdersState } from './OrdersModel';
import { ordersData } from './OrdersThunk';

const initialState: OrdersState = {
  data: [],
  isLoading: true,
  error: null,
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    getOrdersData(state, action: PayloadAction<Order[]>) {
      state.data = action.payload;
      state.isLoading = false;
    },
  },
  extraReducers: {
    [(ordersData.pending as unknown) as string]: (state) => {
      state.isLoading = true;
    },
    [(ordersData.fulfilled as unknown) as string]: (state, action) => {
      ordersSlice.caseReducers.getOrdersData(state, action);
      state.isLoading = false;
    },
    [(ordersData.rejected as unknown) as string]: (state, { payload }) => {
      if (payload) {
        state.error = payload.message;
      }
      state.isLoading = false;
    },
  },
});

export const getOrdersState = createSelector(
  (state: RootState) => state?.ordersData?.orders,
  (orders) => {
    return orders;
  },
);

export default ordersSlice.reducer;
