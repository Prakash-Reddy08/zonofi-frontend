import { Api } from '../api';
import { Division, DivisionCustomer } from './model';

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
    getDivisionCustomers: builder.query<
      DivisionCustomer[],
      { workspaceId: string; id: string }
    >({
      query(arg) {
        return {
          url: `division/${arg.id}/customers`,
          params: { workspaceId: arg.workspaceId },
          method: 'GET',
        };
      },
    }),
  }),
});

export const { useLazyGetDivisionsQuery, useLazyGetDivisionCustomersQuery } =
  divisionApi;
