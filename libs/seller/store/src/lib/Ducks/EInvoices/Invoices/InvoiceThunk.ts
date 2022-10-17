//@ts-nocheck

import _identity from 'lodash/identity';
import _pickBy from 'lodash/pickBy';
import axios from 'axios';
import { userOperations } from '../../User';
import { Api } from '@zonofi/seller-helpers';
import {
  getInvoicesFailed,
  getInvoicesSuccess,
  removeInvoice,
  updateInvoice,
} from './InvoiceSlice';
import { AlertMessage } from '@zonofi/seller-components';
import { bugsnagService, envConfig } from '@zonofi/seller-helpers';

const API_ENDPOINT = envConfig.getConfigValue('API_ENDPOINT');

console.log('API_ENDPOINT', API_ENDPOINT);

export const getAuthorizationToken = (payload) => async (dispatch) => {
  console.log('payload', payload);
  const { workspaceId } = payload;
  try {
    const response = await Api.get(`login/${workspaceId}`);
    console.log('integration token', response);
    if (response?.status === 200) {
      const user = userOperations.getUser();
      const userObj = {
        id: user.id,
        integrationToken: response.data.token,
      };
      if (userObj) {
        await dispatch(
          userOperations.updateUserToServer({
            userObj,
          })
        );
        return response.data.token;
      }
    }
  } catch (error) {
    if (error.response?.status !== 401 && error.response?.status !== 500) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting integration token' });
      console.log(error);
    }
  }
};

export const getUploadInvoiceHistoryFromServer = (payload) => async () => {
  try {
    const user = userOperations.getUser();
    const headers = { module: 'integration', workspaceId: user.workspaceId };
    const params = _pickBy(payload, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    const url = `api/batches/list?${queryParams}`;
    const response = await Api.get(url, { headers: headers });
    return response.data.data;
  } catch (err) {
    console.log(err);
  }
};

export const getInvoicesFromServer =
  (workspaceId, payload) => async (dispatch) => {
    const { pageNo, isSort } = payload;
    try {
      delete payload.isSort;
      const user = userOperations.getUser();
      const headers = { authorizationToken: user.integrationToken };
      console.log('headers', headers, user);
      const params = _pickBy(payload, _identity);
      //@ts-ignore
      if (params.invoiceDate === 'Invalid date') {
        //@ts-ignore
        delete params.invoiceDate;
      }

      const queryParams = Object.keys(params)
        .map(
          (key) =>
            `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
        )
        .join('&');
      const url = `${API_ENDPOINT}invoiceservice/invoices/${workspaceId}?${queryParams}`;
      const response = await axios({
        method: 'get',
        url: url,
        headers: {
          Authorization: `Bearer ${user?.token}`,
        },
      });
      const invoices = response.data.invoices;
      console.log('21313213', invoices);
      dispatch(
        getInvoicesSuccess({
          invoices: invoices,
          sortBy: isSort,
          pageNo: pageNo,
        })
      );
      return response;
    } catch (err) {
      if (err?.response?.status === 401) {
        dispatch(getAuthorizationToken({ workspaceId }));
        //@ts-ignore
        dispatch(getInvoicesFromServer(payload));
      } else {
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({ error: 'Error in getting invoices' });
        dispatch(getInvoicesFailed(err.toString()));
        console.log(err);
      }
    }
  };

export const cancelInvoice = (payload) => async (dispatch) => {
  const { id } = payload;
  const user = userOperations.getUser();
  const workspaceId = user.workspaceId;
  try {
    const url = `${API_ENDPOINT}invoiceservice/invoices/cancel/${workspaceId}/${id}`;
    // const response = await axios.post(url, reqPayload, {headers: headers});
    const response = await axios({
      method: 'put',
      url: url,
      data: id,
      headers: {
        Authorization: `Bearer ${user?.token}`,
      },
    });
    // const response = await Api.put(`invoices/cancel/${workspaceId}/${id}`, {
    //   id,
    // });
    console.log('response in cancel Invoice', response);
    // let invoices = response.data;
    dispatch(updateInvoice({ id, status: 'C' }));
  } catch (err) {
    if (err.response.status === 401) {
      dispatch(getAuthorizationToken({ workspaceId }));
      dispatch(cancelInvoice(payload));
    } else {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in cancelling invoice' });
      console.log(err);
    }
  }
};

export const deleteInvoice = (payload) => async (dispatch) => {
  const { id } = payload;
  const user = userOperations.getUser();
  const workspaceId = user.workspaceId;
  try {
    const url = `${API_ENDPOINT}invoiceservice/invoices/${workspaceId}/${id}`;
    // const response = await axios.post(url, reqPayload, {headers: headers});
    const response = await axios({
      method: 'delete',
      url: url,
      data: id,
      headers: {
        Authorization: `Bearer ${user?.token}`,
      },
    });
    // const response = await Api.delete(`invoices/${workspaceId}/${id}`, {id});
    console.log('response in delete Invoice', response);
    dispatch(removeInvoice(id));
  } catch (err) {
    if (err.response.status === 401) {
      dispatch(getAuthorizationToken({ workspaceId }));
      dispatch(deleteInvoice(payload));
    } else {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in deleting invoice' });
      console.log(err);
    }
  }
};

export const retryInvoice = (payload) => async (dispatch) => {
  const { id, onSuccess } = payload;
  console.log('id in retry', id);
  const user = userOperations.getUser();
  const workspaceId = user.workspaceId;
  dispatch(updateInvoice({ id, status: 'P' }));
  try {
    const url = `${API_ENDPOINT}invoiceservice/invoices/retrysync/${workspaceId}/${id}`;
    // const response = await axios.post(url, reqPayload, {headers: headers});
    const response = await axios({
      method: 'post',
      url: url,
      data: id,
      headers: {
        Authorization: `Bearer ${user?.token}`,
      },
    });
    // const response = await Api.post(`invoices/retrysync/${workspaceId}/${id}`, {
    //   id,
    // });
    console.log('response in retry Invoice', response);
    onSuccess();
  } catch (err) {
    if (err.response.status === 401) {
      dispatch(getAuthorizationToken({ workspaceId }));
      dispatch(retryInvoice(payload));
    } else {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in retry invoice' });
      console.log(err);
    }
  }
};
