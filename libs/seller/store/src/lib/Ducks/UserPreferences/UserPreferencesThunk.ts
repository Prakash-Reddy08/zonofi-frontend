import { AxiosResponse } from 'axios';
import {
  BankAccountDetails,
  BankAccountDetailsResponse,
  BankDetails,
  PaymentPreferences,
  PaymentPreferencesResponse,
} from './userPreferencesModel';
import { Api } from '@zonofi/seller-helpers';
import { AlertMessage } from '@zonofi/seller-components';
import { bugsnagService } from '@zonofi/seller-helpers';
import {
  updateAccountDetails,
  updateBankDetails,
  updatePaymentPreferences as update,
} from './userPreferencesSlice';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import { dispatch } from '../../root/root';

export const updatePaymentPreferences =
  (payload: PaymentPreferences) => async (dispatch) => {
    const response: AxiosResponse<PaymentPreferencesResponse> = await Api.post(
      'invoiceservice/settings/paymentlink',
      payload
    );
    try {
      if (response?.data?.statusCode === 200) {
        await dispatch(
          update({
            upi: response?.data?.linkSetting?.upi ? true : false,
            netBanking: response?.data?.linkSetting?.netBanking ? true : false,
            wallet: response?.data?.linkSetting?.wallet ? true : false,
            creditCard: response?.data?.linkSetting?.creditCard ? true : false,
            debitCard: response?.data?.linkSetting?.debitCard ? true : false,
          })
        );
      } else {
        AlertMessage('ERROR', response?.data?.message);
        bugsnagService.notify({
          error: 'Error in getting payment invoice record',
        });
      }
    } catch (err) {
      if (err) {
        console.log(err);
        AlertMessage('ERROR', 'Something went wrong...');
        bugsnagService.notify({
          error: 'Something went wrong...',
        });
      }
    }
    return response;
  };

export const getPaymentPreferences = (payload) => async (dispatch) => {
  try {
    const response: AxiosResponse<PaymentPreferencesResponse> = await Api.get(
      `invoiceservice/settings/paymentlink/${payload?.workspaceId}`
    );
    await dispatch(
      update({
        upi: response?.data?.linkSetting?.upi ? true : false,
        netBanking: response?.data?.linkSetting?.netBanking ? true : false,
        wallet: response?.data?.linkSetting?.wallet ? true : false,
        creditCard: response?.data?.linkSetting?.creditCard ? true : false,
        debitCard: response?.data?.linkSetting?.debitCard ? true : false,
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
        error: 'Error in getting payment invoice record',
      });
    }
    return null;
  }
};

export const getBankDetails = (payload) => async (dispatch) => {
  try {
    const { workspaceId } = payload;
    const response: AxiosResponse<BankDetails> = await Api.get(
      `invoiceservice/bankaccount/${workspaceId}`
    );
    console.log(response, 'found');
    const data = response?.data?.bankAccounts?.map((item) => {
      return {
        accountNumber: item?.accountNumber,
        accountHolderName: item?.accountHolderName,
        IFSCCode: item?.IFSCCode,
        bankName: item?.bankName,
      };
    });
    await dispatch(updateBankDetails(data));
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in downloading',
      });
    }
    return null;
  }
};

export const updateBankAccountDetails =
  (payload: BankAccountDetails) => async (dispatch) => {
    const response: AxiosResponse<BankAccountDetailsResponse> = await Api.post(
      'invoiceservice/bankaccount',
      payload
    );
    try {
      // if (response?.data?.statusCode === 200) {
      // await dispatch(
      //   updateAccountDetails({
      //     // IFSCCode: response?.data?.IFSCCode,
      //     // accountNumber: response?.data?.accountNumber,
      //   })
      // );
      // } else {
      // AlertMessage('ERROR', response?.data?.message);
      // bugsnagService.notify({
      //   error: 'Error in getting payment invoice record',
      // });
      // }
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        AlertMessage('ERROR', 'Something went wrong...');
        bugsnagService.notify({
          error: 'Something went wrong...',
        });
      }
    }
    return response;
  };
