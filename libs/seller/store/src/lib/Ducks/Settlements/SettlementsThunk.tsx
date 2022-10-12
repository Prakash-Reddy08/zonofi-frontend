//@ts-nocheck
import { AlertMessage } from '@zonofi/seller-components';
import _pickBy from 'lodash/pickBy';
import { Api } from '@zonofi/seller-helpers';
import _identity from 'lodash/identity';
import { bugsnagService } from '@zonofi/seller-helpers';
import { createAsyncThunk} from '@reduxjs/toolkit';

export const getSettlementListData = createAsyncThunk(
  'routes/all',
  async (payload: any) => {
    try {

      const params = _pickBy(payload, _identity);
      const queryParams = Object.keys(params)
        .map(
          key =>
            `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`,
        )
        .join('&');
      
      const response = await Api.get(
        `invoiceservice/payments/settlements?${queryParams}`,
      );

      return response?.data;
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        console.log(err);
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.',
        );
        bugsnagService.notify({
          error: 'Error in getting payments and customer data',
        });
      }
    }
  },
);
