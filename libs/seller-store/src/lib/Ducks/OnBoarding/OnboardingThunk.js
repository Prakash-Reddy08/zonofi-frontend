import { AlertMessage } from '../../../Common/Components/AlertMessage';
import { Api } from '../../Middlewares';
import { bugsnagService } from '../../../Bugsnag/BugsnagService';
import { addInvite } from './OnboardingSlice';
import axios from 'axios';
import { envConfig } from '../../../Config/envConfig';
import { sessionOperations } from '../Session';
import { createUUID } from '../../../Common/Utils';
import { onSuccessOtp } from '../User/UserThunk';

const API_ENDPOINT = envConfig.getConfigValue('API_ENDPOINT');
console.log('API_ENDPOINT', API_ENDPOINT);

export const InviteViaEmail = (payload) => async (dispatch) => {
  console.log('InviteViaEmail', payload);
  try {
    const response = await Api.post('send/principalinvites/email', payload);
    console.log('response', response);
    if (response.data.success) {
      return response;
    } else {
      let errorMessage = response.data.error.message;
      AlertMessage('ERROR', errorMessage);
    }
  } catch (error) {
    let errorMessage = error.response.data.error.message;
    AlertMessage('ERROR', errorMessage);
    bugsnagService.notify({ error: 'Error in sending invite via Email' });
    console.log(error);
  }
};

export const getInviteDetailsFromToken = (payload) => async (dispatch) => {
  const { token } = payload;
  try {
    dispatch(
      sessionOperations.writeSessionData({
        param: 'isOnBoarding',
        value: true,
      })
    );
    console.log('getInviteDetailsFromToken', payload);
    let url = `${API_ENDPOINT}principalinvite/token?token=${token}`;
    const response = await axios({
      method: 'get',
      url: url,
      headers: {
        requestid: createUUID(),
      },
    });
    // const response = await Api.get(``);
    console.log('response', response);
    if (response) {
      const invite = response?.data?.invite;
      const InviteDetails = {
        id: response?.data?.id,
        inviteId: response?.data?.inviteId,
        name: response?.data?.name,
        email: response?.data?.email,
        companyName: response?.data?.companyName,
        gstin: response?.data?.gstin,
        businessPAN: response?.data?.businessPAN,
        distributorCode: response?.data?.distributorCode,
        physicalAddress: response?.data?.physicalAddress,
        cityId: response?.data?.cityId,
        districtId: response?.data?.districtId,
        stateId: response?.data?.stateId,
        countryId: response?.data?.countryId,
        token: response?.data?.token,
      };
      let customerList = {
        ...invite,
        inviteDetails: InviteDetails,
      };
      console.log('customerList', customerList);
      dispatch(addInvite(customerList));
      return response;
    }
  } catch (error) {
    // AlertMessage('ERROR', 'Something went wrong, Please try after some time.');
    bugsnagService.notify({
      error: 'Error in getting InviteDetails through token',
    });
    console.log(error);
  }
};

export const verifyotp = (payload) => async (dispatch) => {
  try {
    const response = await Api.post('verifyotp/create-workspace', payload);
    console.log('verifyotp', response);
    console.log(
      'loginAttempts',
      response?.status === 200 &&
        !response.data?.loginAttemptsLeftmessage &&
        !response.data?.message &&
        !response?.data?.workspaceExists
    );
    if (
      response?.status === 200 &&
      !response.data?.loginAttemptsLeftmessage &&
      !response.data?.message &&
      !response?.data?.workspaceExists
    ) {
      console.log('responseverifyotp', response.data?.loginAttemptsLeftmessage);
      processingAfterVerifyOtp(response);
    }
    // else {
    //   dispatch(userOperations.onVerifyOTPFailed(response.data));
    // }
    return response;
  } catch (error) {
    let errorMessage = error.response.data.error.message;
    AlertMessage('ERROR', errorMessage);
    bugsnagService.notify({ error: 'Error in verifying otp' });
    console.log('error in verify OTP', error);
    return error;
  }
};

export const processingAfterVerifyOtp = (response) => async (dispatch) => {
  await dispatch(
    sessionOperations.writeSessionData({
      param: 'isOnBoardingSuccess',
      value: true,
    })
  );
  await dispatch({ type: 'onboarding', payload: [] });
  await dispatch(onSuccessOtp(response?.data));
};
