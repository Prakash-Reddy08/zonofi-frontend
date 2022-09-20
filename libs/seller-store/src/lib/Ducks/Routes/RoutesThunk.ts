import { createAsyncThunk } from '@reduxjs/toolkit';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import { Api } from '@zonofi/seller-helpers';
import { RouteResponse } from './RoutesModel';

interface Payload {
  workspaceId: string;
  hierarchy: string;
}

export const routesList = createAsyncThunk(
  'routes/all',
  async (payload: Payload) => {
    const { workspaceId, ...paramObject } = payload;
    const params = _pickBy(paramObject, _identity);
    const queryParams = Object.keys(params)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
      )
      .join('&');
    const response = await Api.get<RouteResponse>(
      `teams/groups/${workspaceId}?${queryParams}`
    );
    return response.data;
  }
);
