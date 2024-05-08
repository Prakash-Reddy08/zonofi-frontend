import { ListInputItemOptions, getQueryParams } from '@zonofi/shared';
import { Api } from '../api';
import {
    CategoriesResponse,
    CategoriesRequest,
    CreateCategoriesResponse,
    CreateCategoriesRequest,
} from './model';
import { addListInputItems } from '../filter';

export const categoryApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query<
    CategoriesResponse,
    CategoriesRequest
    >({
      query(arg) {
        const { workspaceId, sellerWorkspaceId, ...params } = arg;
        return {
          url: `commerce-v2/categories/${workspaceId}`,
          method: 'GET',
          params: {sellerWorkspaceId},
          body: params
        };
      },
    }),
    createCategories: builder.mutation<
    CreateCategoriesResponse,
    CreateCategoriesRequest
    >({
      query(arg) {
        const { workspaceId, ...params } = arg;
        return {
          url: `hub/commerce-v2/category/${workspaceId}`,
          body: params,
          method: 'POST',
        };
      },
    }),

  }),
});

export const {
  useLazyGetCategoriesQuery,
  useCreateCategoriesMutation
} = categoryApi;
