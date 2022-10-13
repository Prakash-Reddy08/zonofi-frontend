import { AxiosResponse } from 'axios';
import {
  PaymentPreferences,
  PaymentPreferencesResponse,
} from './userPreferencesModel';
import { Api } from '@zonofi/seller-helpers';
import { AlertMessage } from '@zonofi/seller-components';
import { bugsnagService } from '@zonofi/seller-helpers';

export const getPaymentPreferences =
  (payload: PaymentPreferences) => async (dispatch) => {
    try {
      const response: AxiosResponse<PaymentPreferencesResponse> =
        await Api.post('invoiceservice/settings/paymentlink', payload);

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
