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
    const { sellerWorkspaceId, workspaceId } = payload;
    const response = await Api.post(
      `commerce-v2/products/search/a9f32728-13f6-45f0-a3b1-5e6386c80b4f`,
      { searchKey: '', includeFacets: true, facetFilter: null }
    );
    return response.data.facets as ProductsFacets[];
  }
);
