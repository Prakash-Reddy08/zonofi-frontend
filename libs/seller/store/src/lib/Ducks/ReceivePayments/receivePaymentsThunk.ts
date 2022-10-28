import { createAsyncThunk } from '@reduxjs/toolkit';
import { Api } from '@zonofi/seller-helpers';
import {
  ReceivePaymentsResponse,
  TeamMemberPaymentTransactions,
  PaymentsAggrigatedResponse,
  ReceivedPaymentsDetailsResponse,
} from './receivePaymentsModel';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import {
  addReceivePaymentsList,
  addPaymentsList,
  updatePaymentsSummary,
  updateReceivedPaymentsData,
} from './receivePaymentsSlice';
import { AlertMessage } from '@zonofi/seller-components';
import _isEmpty from 'lodash/isEmpty';
import _ from 'lodash';
import { dispatch } from '../../root/root';

interface Payload {
  sellerWorkspaceId: string;
  pageNo?: number;
  pageSize?: number;
}

export const getReceivePaymentsList = (payload: Payload) => async () => {
  const response = await Api.get<ReceivePaymentsResponse>(
    `invoiceservice/payments/received?${getParams(payload)}`
  );
  response?.data && dispatch(addReceivePaymentsList(response?.data));
  return response?.data;
};

export const getReceivedPaymentsDetails = (payload) => async () => {
  const response = await Api.get<ReceivedPaymentsDetailsResponse>(
    `invoiceservice/payments/received/details?${getParams(payload)}`
  );
  response?.data && dispatch(updateReceivedPaymentsData(response?.data));
  return response?.data;
};

export const getPaymentsList = (payload: Payload) => async () => {
  const response = await Api.get<TeamMemberPaymentTransactions>(
    `invoiceservice/payments?${getParams(payload)}`
  );
  response?.data && dispatch(addPaymentsList(response?.data));
  return response?.data;
};

export const getPaymentsListSummary = (payload) => async () => {
  const response = await Api.get<PaymentsAggrigatedResponse>(
    `invoiceservice/payments/aggregated?${getParams(payload)}`
  );
  response?.data && dispatch(updatePaymentsSummary(response?.data));
  return response?.data;
};

export const submitReceivedPayments = (payload) => async () => {
  try {
    const response = await Api.post(
      'invoiceservice/payments/received',
      payload
    );
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
    }
    return null;
  }
};

const getParams = (payload: any) => {
  const params = _pickBy(payload, _identity);
  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');

  return queryParams;
};
