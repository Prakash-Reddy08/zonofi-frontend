import { AxiosResponse } from 'axios';
import {
  PaymentPreferences,
  PaymentPreferencesResponse,
} from './userPreferencesModel';
import { Api } from '@zonofi/seller-helpers';
import { AlertMessage } from '@zonofi/seller-components';
import { bugsnagService } from '@zonofi/seller-helpers';
import { updatePaymentPreferences as update } from './userPreferencesSlice';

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
