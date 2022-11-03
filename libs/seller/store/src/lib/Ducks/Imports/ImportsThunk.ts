//@ts-nocheck
import { Api } from '@zonofi/seller-helpers';
import { userOperations } from '../User';
import { updateImport, getImportsSuccess } from './importsSlice';
import _identity from 'lodash/identity';
import _pickBy from 'lodash/pickBy';
import { envConfig, bugsnagService } from '@zonofi/seller-helpers';
import { AlertMessage } from '@zonofi/seller-components';

const API_ENDPOINT = envConfig.getConfigValue('API_ENDPOINT_INTEGRATION');
console.log('API_ENDPOINT', API_ENDPOINT);

export const getAuthorizationToken = (payload) => async (dispatch) => {
  console.log('payload', payload);
  const { workspaceId } = payload;
  try {
    const response = await Api.get(`login/${workspaceId}`);
    console.log('integration token', response.data);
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
  } catch (error) {
    if (error.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting integration token' });
      console.log(error);
    }
  }
};
export const uploadLedgers = (payload) => async (dispatch) => {};

export const getBatchesList = (payload) => async (dispatch) => {
  const { workspaceId } = payload;
  try {
    console.log('getBatchesList', payload);
    const user = userOperations.getUser();
    const headers = { authorizationToken: user.integrationToken };
    console.log('headers', headers, user);
    const params = _pickBy(payload, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    console.log('queryParams', queryParams);
    const url = `api/batches/list?${queryParams}`;
    const response = await Api.get(url, {
      headers: {
        module: 'integration',
        workspaceId: user.workspaceId,
      },
    });
    console.log('response', response);
    if (response.data) {
      console.log('response data', response.data);
      const batchesList = response.data.data;
      console.log('batchesList', batchesList);
      dispatch(getImportsSuccess(batchesList));
    }
    return response;
  } catch (error) {
    console.log('error', error, error.response.status);
    if (error.response.status === 401) {
      dispatch(getAuthorizationToken({ workspaceId }));
      dispatch(getBatchesList(payload));
    } else {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting batches list' });
    }
  }
};

export const getBulkBatchesList = (payload) => async (dispatch) => {
  const { workspaceId } = payload;
  try {
    console.log('getBatchesList', payload);
    const user = userOperations.getUser();
    const headers = { authorizationToken: user.integrationToken };
    console.log('headers', headers, user);
    const params = _pickBy(payload, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    console.log('queryParams', queryParams);
    const url = `api/batches/bulk/logs?${queryParams}`;
    const response = await Api.get(url, {
      headers: {
        module: 'integration',
        workspaceId: user.workspaceId,
      },
    });
    console.log('response', response);
    if (response.data) {
      console.log('response data', response.data);
      const batchesList = response.data.data;
      console.log('batchesList', batchesList);
      dispatch(getImportsSuccess(batchesList));
    }
    return response;
  } catch (error) {
    //console.log('error', error, error.response.status);
    if (error?.response?.status === 401) {
      dispatch(getAuthorizationToken({ workspaceId }));
      dispatch(getBatchesList(payload));
    } else {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting batches list' });
    }
  }
};

export const uploadFile = (payload, uploadType) => async (dispatch) => {
  console.log('uploadCustomers', payload);
  const { workspaceId, files } = payload;
  const user = userOperations.getUser();
  let url = '';
  switch (uploadType) {
    case 'Ledger':
      url = 'upload/ledgers';

      break;
    case 'Customer':
      url = 'upload/customers';

      break;
    case 'Cheque':
      url = 'upload/paymentinstruments';

      break;
    case 'Products':
      url = 'upload/products';
      break;
    case 'Orders':
      url = 'upload/orders';
      break;
    case 'Claims':
      url = 'upload/claims';
      break;
    case 'Payments':
      url = 'upload/payments';
      break;
    default:
      break;
  }
  files.forEach(async (file) => {
    if (file.data) {
      try {
        const reqPayload = {
          records: file.data,
          workspaceId: user.workspaceId,
          fileName: file.name,
        };
        console.log('reqPayload', reqPayload, url);
        // const response = await axios.post(url, reqPayload, {headers: headers});
        const response = await Api.post(url, reqPayload, {
          headers: {
            module: 'integration',
            workspaceId: user.workspaceId,
          },
        }).catch((err) => {
          console.log('err', err.response.status);
        });
        console.log('uploadCheques response', response);
        //@ts-ignore
        if (response?.data?.error) {
          AlertMessage(
            'Upload Error',
            response?.data?.error?.message ??
              'Something went wrong, Please try after some time.'
          );
        } else {
          //@ts-ignore
          dispatch(updateImport(response.data.data));
        }
      } catch (error) {
        if (error.response.status === 401) {
          dispatch(getAuthorizationToken({ workspaceId }));
          dispatch(uploadFile(payload, uploadType));
        } else {
          AlertMessage(
            'ERROR',
            'Something went wrong, Please try after some time.'
          );
          bugsnagService.notify({ error: `Error in uploading ${uploadType}` });
          console.log('error', error);
        }
      }
    }
  });
};

export const getBatchLogs = (payload) => async (dispatch) => {
  try {
    const params = _pickBy(payload, _identity);
    const user = userOperations.getUser();
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    const response = await Api.get(`api/batches/logs?${queryParams}`, {
      headers: {
        module: 'integration',
        workspaceId: user.workspaceId,
      },
    });
    return response.data;
  } catch (err) {
    console.log(err);
  }
};

export const getBatchLogsForCsvDownload = (payload) => async (dispatch) => {
  try {
    const { batchId, pageNo, includeRecords } = payload;
    const user = userOperations.getUser();
    const response = await Api.get(
      `api/batches/bulk/logs?batchId=${batchId}&pageNo=${pageNo}&includeRecords=${includeRecords}`,
      {
        headers: {
          module: 'integration',
          workspaceId: user.workspaceId,
        },
      }
    );
    return response.data;
  } catch (err) {
    console.log(err);
  }
};
