import { Api } from '../api';
import {
  CategoriesResponse,
  CategoriesRequest,
  CreateCategoriesResponse,
  CreateCategoriesRequest,
  MapProductCategoryRequest,
  MapProductCategoryResponse,
  UpdateCategoriesResponse,
  UpdateCategoriesRequest,
} from './model';

export const categoryApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.mutation<CategoriesResponse, CategoriesRequest>({
      query(arg) {
        const { workspaceId, ...remainParams } = arg;
        const { sellerWorkspaceId, ...body } = remainParams;

        return {
          url: `hub/commerce-v2/categories/${workspaceId}`,
          method: 'POST',
          params: { sellerWorkspaceId },
          body: body,
        };
      },
    }),
    createCategories: builder.mutation<
      CreateCategoriesResponse,
      CreateCategoriesRequest
    >({
      query(arg) {
        const { workspaceId, ...remainParams } = arg;
        const { sellerWorkspaceId, ...body } = remainParams;
        return {
          url: `hub/commerce-v2/category/${workspaceId}`,
          body: body,
          params: { sellerWorkspaceId },
          method: 'POST',
        };
      },
    }),
    updateCategories: builder.mutation<
      UpdateCategoriesResponse,
      UpdateCategoriesRequest
    >({
      query(arg) {
        const { workspaceId, ...remainParams } = arg;
        const { sellerWorkspaceId, ...body } = remainParams;
        return {
          url: `hub/commerce-v2/category/update/${workspaceId}`,
          body: body,
          params: { sellerWorkspaceId },
          method: 'POST',
        };
      },
    }),
    mapProductCategory: builder.mutation<
      MapProductCategoryResponse,
      MapProductCategoryRequest
    >({
      query(arg) {
        const { workspaceId, ...remainParams } = arg;
        const { sellerWorkspaceId, ...body } = remainParams;
        return {
          url: `hub/commerce-v2/category/map-products/${workspaceId}`,
          body: body,
          params: { sellerWorkspaceId },
          method: 'POST',
        };
      },
    }),
  }),
});

export const {
  useGetCategoriesMutation,
  useCreateCategoriesMutation,
  useMapProductCategoryMutation,
  useUpdateCategoriesMutation,
} = categoryApi;
