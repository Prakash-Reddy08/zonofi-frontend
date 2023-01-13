import { Api } from '../../Middlewares';
import { AlertMessage } from '@zonofi/shared';
import { bugsnagService } from '@zonofi/seller-utilities';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import { dispatch } from '../../root/root';
import { addProducts } from './ProductsSlice';
import { Products } from './ProductsModel';
import { userOperations } from '../User';

export const getProducts = (payload) => async () => {
  try {
    const { workspaceId } = payload;
    const url = `commerce/products/${workspaceId}`;
    const { workspaceId, ...paramObject } = payload;
    // let url = `commerce/products/${workspaceId}`;
    let url = `commerce-v2/products/search/${workspaceId}?${getQueryParams(
      paramObject
    )}`;
    const response = await Api.get<Products>(url);
    if (response?.data) {
      dispatch(addProducts(response?.data?.productVariantsData));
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

export const uploadProductsCSV = (payload) => async () => {
  const { files, onSuccess } = payload;
  const user = userOperations.getUser();
  const { workspaceId } = user;
  const url = 'upload/products';
  files.forEach(async (file) => {
    if (file.data) {
      try {
        await Api.post(
          url,
          { workspaceId: workspaceId, records: file.data },
          {
            headers: {
              module: 'integration',
            },
          }
        );
        if (onSuccess) {
          onSuccess();
        }
      } catch (error) {
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({ error: 'Error in uploading products' });
      }
    }
  });
};

const getQueryParams = (payload: any) => {
  const params = _pickBy(payload, _identity);
  return Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
};
