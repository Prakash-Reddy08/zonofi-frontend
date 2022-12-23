//@ts-nocheck
import { bugsnagService } from '@zonofi/seller-helpers';
import { AlertMessage } from '@zonofi/seller-components';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import { Api } from '@zonofi/seller-helpers';
import { downloadsOperations } from '../Downloads';
import { getChequeBookSuccess } from './ChequeBookSlice';

export const getChequeBookReports = (payload) => async (dispatch) => {
  const { workspaceId, ...paramObject } = payload;
  const params = _pickBy(paramObject, _identity);
  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
  try {
    const response = await Api.get(
      `paymentinstruments/${workspaceId}?${queryParams}`
    );
    dispatch(
      getChequeBookSuccess({
        chequeBookItems: response.data,
        pageNo: payload.pageNo,
      })
    );
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in getting cheque book reports',
      });
    }
  }
};

export const searchChequeBookReports = (payload) => async (dispatch) => {
  const { workspaceId, ...paramObject } = payload;
  const params = _pickBy(paramObject, _identity);
  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
  try {
    const response = await Api.get(
      `paymentinstruments/search/${workspaceId}?${queryParams}`
    );
    console.log('searchChequeBookReports', response.data);
    dispatch(
      getChequeBookSuccess({
        chequeBookItems: response.data,
        pageNo: payload.pageNo,
      })
    );
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in getting cheque book reports',
      });
    }
  }
};

export const downloadChequeBookReports = (payload) => async (dispatch) => {
  const { workspaceId, ...paramObject } = payload;
  const params = _pickBy(paramObject, _identity);
  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
  try {
    const response = await Api.get(
      `paymentinstruments/download/${workspaceId}?${queryParams}`
    );
    console.log('In download', payload, response);
    if (response?.status === 200 && response?.data) {
      const {
        id,
        downloadContentType,
        status,
        taskType,
        createdDate,
        workspaceId,
        queryParams,
      } = response.data;
      const { partyWorkspaceId } = queryParams;
      dispatch(
        downloadsOperations.createDownloadTask({
          id,
          createdDate,
          status,
          taskType,
          contentType: downloadContentType,
          workspaceId,
          data: {
            partyWorkspaceId,
          },
        })
      );
      console.log(response.data, 'cheque data');
      return response.data;
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in downloading cheque book reports',
      });
      console.log('error response of download ledger', err);
    }
  }
};
