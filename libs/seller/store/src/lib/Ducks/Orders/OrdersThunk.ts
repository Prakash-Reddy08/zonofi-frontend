import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import { Api } from '../../Middlewares';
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

export const changeOrderDetailsStatus = (payload) => async () => {
  const { workspaceId, orderId } = payload;
  try {
    const orderResponse = await Api.get(
      `commerce-v2/orders/${workspaceId}/${orderId}}`
    );
    const body = {
      documentDate: orderResponse?.data?.documentDate,
      status: 'WaitingForCNF',
      orderMetaData: { ...orderResponse?.data?.orderMetaData },
      orderLine: [],
    };
    const response = await Api.post(`commerce-v2/orders/${workspaceId}`, body);

    if (response) {
      return response;
    }
    return '';
  } catch (error) {
    return '';
    // AlertMessage('ERROR', 'Something went wrong, Please try after some time.');

    console.log(error);
  }
};
