import { Api } from '../api';
import { Division } from './model';

export const divisionApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getDivisions: builder.query<
      Division[],
      { workspaceId: string; id?: string }
    >({
      query(arg) {
        return {
          url: `division`,
          params: arg,
          method: 'GET',
        };
      },
    }),
  }),
});

export const { useLazyGetDivisionsQuery } = divisionApi;
