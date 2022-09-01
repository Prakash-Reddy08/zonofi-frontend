import _identity from 'lodash/identity';
import _pickBy from 'lodash/pickBy';
import { createAsyncThunk } from '@reduxjs/toolkit';
import moment from 'moment';

import Api from '../../Middlewares/Api';
import { getLedgerSuccess } from './LedgerSlice';
import { downloadsOperations } from '../Downloads';
import { AlertMessage } from '../../../Common/Components/AlertMessage';
import { bugsnagService } from '../../../Bugsnag/BugsnagService';

export const getLedgerPartyList = (payload) => async (dispatch) => {
  const { workspaceId, ...paramObject } = payload;
  const params = _pickBy(paramObject, _identity);
  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
  try {
    const response = await Api.get(
      `ledgers/party/${workspaceId}?${queryParams}`
    );
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting ledger party list' });
      console.log(err);
    }
  }
};

export const getLedgerSummary = (payload) => async (dispatch) => {
  const { workspaceId, ...paramObject } = payload;
  const params = _pickBy(paramObject, _identity);
  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
  try {
    const response = await Api.get(
      `ledgers/summary/${workspaceId}?${queryParams}`
    );
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting ledger summary' });
      console.log(err);
    }
  }
};

export const getLedgerBalance = (payload) => async (dispatch) => {
  const { workspaceId, ...paramObject } = payload;
  const params = _pickBy(paramObject, _identity);
  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
  try {
    const response = await Api.get(
      `ledgers/balance/${workspaceId}?${queryParams}`
    );
    return response;
  } catch (err) {
    bugsnagService.notify({ error: 'Error in getting ledger balance' });
    console.log(err);
  }
};

export const getLedgerTransaction = (payload) => async (dispatch) => {
  const { workspaceId, ...paramObject } = payload;
  const params = _pickBy(paramObject, _identity);
  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
  try {
    const response = await Api.get(
      `ledgers/transactions/${workspaceId}?${queryParams}`
    );
    if (paramObject?.paginate) {
      let ledgerItems = response.data?.records;
      dispatch(
        getLedgerSuccess({
          ledgerItems: ledgerItems,
          pageNo: paramObject.pageNo,
        })
      );
      console.log('ledger data', response.data);
      return response;
    } else {
      let ledgerItems = response.data;
      dispatch(
        getLedgerSuccess({
          ledgerItems: ledgerItems,
          pageNo: paramObject.pageNo,
        })
      );
      console.log('ledger data', response.data);
      return ledgerItems;
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting ledger transactions' });
      console.log(err);
    }
  }
};

export const getLedgerTransactionSearch = (payload) => async (dispatch) => {
  const { workspaceId, ...paramObject } = payload;
  const params = _pickBy(paramObject, _identity);
  const queryParams = Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
  try {
    const response = await Api.get(
      `ledger/transactions/search/${workspaceId}?${queryParams}`
    );
    if (paramObject?.paginate) {
      let ledgerItems = response.data?.records;
      dispatch(
        getLedgerSuccess({
          ledgerItems: ledgerItems,
          pageNo: paramObject.pageNo,
        })
      );
      console.log('ledger data', response.data);
      return response;
    } else {
      let ledgerItems = response.data;
      dispatch(
        getLedgerSuccess({
          ledgerItems: ledgerItems,
          pageNo: paramObject.pageNo,
        })
      );
      console.log('ledger data', response.data);
      return ledgerItems;
    }
  } catch (err) {
    bugsnagService.notify({ error: 'Error in searching ledger transaction' });
    console.log(err);
  }
};

export const downloadLedger = (payload) => async (dispatch) => {
  console.log('in download ledger', payload);
  const { workspaceId, ...paramObject } = payload;
  try {
    const response = await Api.post(
      `ledgers/download/${workspaceId}`,
      paramObject
    );
    console.log('response of download ledger', response);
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
      return response.data;
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in downloading ledger' });
      console.log(err);
    }
  }
};
