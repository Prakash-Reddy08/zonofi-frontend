//@ts-nocheck

import { AlertMessage } from '@zonofi/shared';
import _identity from 'lodash/identity';
import _pickBy from 'lodash/pickBy';
import { Api } from '../../Middlewares';
import { bugsnagService } from '@zonofi/seller-utilities';
import { getEkycFailed, getEkycSuccess } from './EkycSlice';
import { workspacesOperations } from '../Workspaces';

export const getEkycDetails = (payload) => async (dispatch) => {
  const { workspaceId, ...paramObject } = payload;
  try {
    const params = _pickBy(paramObject, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    // const response = await Api.get(
    //   `invoiceservice/kyc?workspaceId=${workspaceId}&${queryParams}`
    // );
    // const kycData = response.data;
    // dispatch(getEkycSuccess({ ekycDetails: kycData }));
    // //@ts-ignore
    // const workspace = workspacesOperations.getWorkspaceById(workspaceId);
    // const updatedWorkspace = {
    //   ...workspace,
    //   isInZonoMoney: kycData?.kycStatus === 'APPROVED',
    // };
    // dispatch(workspacesOperations.updateWorkspace(workspace));
    return {};
  } catch (err) {
    if (err?.response?.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting ekyc details' });
      dispatch(getEkycFailed(err.toString()));
      console.log(err);
    }
  }
};

export const updatePanDetails = (payload) => async (dispatch) => {
  try {
    const response = await Api.post('invoiceservice/kyc/pan', payload);
    return response;
  } catch (err) {
    if (err?.response?.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in updating pancard' });
      console.log(err);
    }
  }
};

export const updateBankDetails = (payload) => async (dispatch) => {
  try {
    const response = await Api.post('invoiceservice/bankaccount', payload);
    return response;
  } catch (err) {
    if (err?.response?.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in updating bank acoount details',
      });
      console.log(err);
    }
  }
};

export const updateAadharDetails = (payload) => async (dispatch) => {
  try {
    const response = await Api.post('invoiceservice/kyc/aadhar', payload);
    return response;
  } catch (err) {
    if (err?.response?.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in updating aadhar details' });
      console.log(err);
    }
  }
};

export const signUrl = (payload) => async (dispatch) => {
  try {
    const response = await Api.post('sign/url', payload);
    return response;
  } catch (err) {
    if (err?.response?.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in getting url' });
      console.log(err);
    }
  }
};

export const submitEkycDetails = (payload) => async (dispatch) => {
  try {
    const response = await Api.post('invoiceservice/kyc/submit', payload);
    return response;
  } catch (err) {
    if (err?.response?.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({ error: 'Error in submitting kyc details' });
      console.log(err);
    }
  }
};
