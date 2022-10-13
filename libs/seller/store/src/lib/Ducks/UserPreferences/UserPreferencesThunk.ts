import { AxiosResponse } from 'axios';
import {
  PaymentPreferences,
  PaymentPreferencesResponse,
} from './userPreferencesModel';
import { Api } from '@zonofi/seller-helpers';
import { AlertMessage } from '@zonofi/seller-components';
import { bugsnagService } from '@zonofi/seller-helpers';
import { updatePaymentPreferences } from './userPreferencesSlice';

export const getPaymentPreferences =
  (payload: PaymentPreferences) => async (dispatch) => {
    try {
      const response: AxiosResponse<PaymentPreferencesResponse> =
        await Api.post('invoiceservice/settings/paymentlink', payload);
      await dispatch(
        updatePaymentPreferences({
          upi: response?.data?.upi ? true : false,
          netBanking: response?.data?.netBanking ? true : false,
          wallet: response?.data?.wallet ? true : false,
          creditCard: response?.data?.creditCard ? true : false,
          debitCard: response?.data?.debitCard ? true : false,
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
