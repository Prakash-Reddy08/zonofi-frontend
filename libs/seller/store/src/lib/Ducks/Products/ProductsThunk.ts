import { Api } from '@zonofi/seller-helpers';
import { AlertMessage } from '@zonofi/seller-components';
import { bugsnagService } from '@zonofi/seller-helpers';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import { dispatch } from '../../root/root';

import { AxiosResponse } from 'axios';
import { addProducts } from './ProductsSlice';
import { Products } from './ProductsModel';

export const getProducts = (payload) => async () => {
  try {
    const { workspaceId } = payload;
    let url = `commerce/products/${workspaceId}`;
    const response = await Api.get<Products>(url);
    if (response?.data) {
      dispatch(addProducts(response?.data));
      return response?.data;
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in displaying Collection Report Summary data',
      });
    }
  }
  return null;
};

const getQueryParams = (payload: any) => {
  const params = _pickBy(payload, _identity);
  return Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
};
