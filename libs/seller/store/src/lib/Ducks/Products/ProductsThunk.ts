import { Api } from '@zonofi/seller-helpers';
import { AlertMessage } from '@zonofi/seller-components';
import { bugsnagService } from '@zonofi/seller-helpers';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import { dispatch } from '../../root/root';
import {
  addFacetData,
  addProducts,
  editProductDetailsData,
} from './ProductsSlice';
import {
  createProductRequest,
  Facet2,
  ProductDetailsRequest,
  ProductDetailsResponse,
  ProductDetailsResponseList,
  Products,
  ProductVariant,
} from './ProductsModel';
import { userOperations } from '../User';

export const getProducts = (payload) => async () => {
  try {
    const {
      workspaceId,
      customerWorksapceId,
      pageNo,
      pageSize,
      searchKey,
      includeFacets,
    } = payload;
    const queryParams = { customerWorksapceId, pageNo, pageSize };
    const body = { searchKey, includeFacets };
    let url = `commerce-v2/products/search/${workspaceId}?${getQueryParams(
      queryParams
    )}`;
    const response = await Api.post<Products>(url, body);
    let temp: ProductVariant[] = [];
    if (response?.data) {
      response?.data?.products?.map((item) => {
        temp = [...temp, ...item.productVariants];
      });
      const productVariantData = temp;
      dispatch(addProducts(productVariantData));
      dispatch(addFacetData(response?.data?.facets));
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

export const getProductDetails =
  (payload: ProductDetailsRequest) => async () => {
    const { workspaceId, ...paramObject } = payload;
    try {
      let url = `commerce-v2/products/findById/${workspaceId}`;
      const response = await Api.post<ProductDetailsResponseList>(
        url,
        paramObject
      );
      if (response?.data) {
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

export const postProductDetails =
  (payload: createProductRequest, workspaceId: string) => async () => {
    try {
      let url = `commerce-v2/products/${workspaceId}`;
      const response = await Api.post<ProductDetailsResponseList>(url, payload);
      if (response && response.status === 201 && response?.data) {
        AlertMessage('Product Created', 'Product Created Successfully', true);
        dispatch(editProductDetailsData(true));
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

export const getTaxCategory = () => async () => {
  try {
    const response = await Api.get(`commerce-v2/taxation/category`);
    return response?.data;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      console.log(err);
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in getting payments and customer data',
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
