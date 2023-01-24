import { createAsyncThunk } from '@reduxjs/toolkit';
import { Api } from '@zonofi/seller-helpers';
import { Product } from '../Products';
import { Customers, ProductsFacets, Routes } from './model';

export const customersList = createAsyncThunk(
  'customers/all',
  async (workspaceId: string) => {
    const response = await Api.get(`customers/${workspaceId}`);
    return response.data.records as Customers[];
  }
);
export const hierarchyRoutesList = createAsyncThunk(
  'routes/all',
  async (workspaceId: string) => {
    const response = await Api.get(
      `teams/groups/${workspaceId}?hierarchy=route`
    );
    return response.data as Routes[];
  }
);
export const productsFacetsList = createAsyncThunk(
  'productsFacets/all',
  async (payload: any) => {
    const { sellerWorkspaceId, workspaceId, customerWorksapceId } = payload;
    const response = await Api.post(
      customerWorksapceId
        ? `commerce-v2/products/search/${sellerWorkspaceId}?customerWorksapceId=${customerWorksapceId}`
        : `commerce-v2/products/search/${workspaceId}`,
      { searchKey: '', includeFacets: true, facetFilter: null }
    );
    return response.data.facets as ProductsFacets[];
  }
);
