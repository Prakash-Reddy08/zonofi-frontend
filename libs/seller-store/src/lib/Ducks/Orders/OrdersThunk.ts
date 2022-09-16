import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import { Api } from '@zonofi/seller-helpers';
import { Order, OrderRequest } from './OrdersModel';
import { createAsyncThunk } from '@reduxjs/toolkit';

export const ordersData = createAsyncThunk(
  'orders/getOrders',
  async (payload: OrderRequest) => {
    const response = await Api.get<Order[]>(
      `commerce/orders/view/latest?${getQueryParams(payload)}`
    );
    return response.data;
  }
);

const getQueryParams = (payload: any) => {
  const params = _pickBy(payload, _identity);
  return Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
};
