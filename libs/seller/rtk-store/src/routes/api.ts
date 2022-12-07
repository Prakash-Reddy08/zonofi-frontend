import { RouteRequest, RouteResponse } from './model';
import { Api } from '../api';
import _ from 'lodash';

export const routesApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getRoute: builder.query<RouteResponse, RouteRequest>({
      query: (params: RouteRequest) => ({
        url: `teams/groups/${params.workspaceId}?hierarchy=${params.hierarchy}`,
        method: 'GET',
      }),
    }),
  }),
});

export const { useLazyGetRouteQuery } = routesApi;
