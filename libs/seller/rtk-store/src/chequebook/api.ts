import { Api } from '../api';
import {
  ChequeBookRequest,
  ChequeBookResponse,
  DownloadChequeBookResponse,
  QueryParams,
  SearchChequeBookRequest,
} from './model';

export const chequebookApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getChequeBookReports: builder.query<
      ChequeBookResponse,
      { workspaceId: string; params: ChequeBookRequest }
    >({
      query(arg) {
        return {
          url: `paymentinstruments/${arg.workspaceId}`,
          method: 'GET',
          params: arg.params,
        };
      },
    }),
    searchChequeBookReports: builder.query<
      ChequeBookResponse,
      { workspaceId: string; params: SearchChequeBookRequest }
    >({
      query(arg) {
        return {
          url: `paymentinstruments/search/${arg.workspaceId}`,
          method: 'GET',
          params: arg.params,
        };
      },
    }),
    downloadChequeBookReports: builder.mutation<
      DownloadChequeBookResponse,
      QueryParams
    >({
      query: (QueryParams) => {
        return {
          url: 'paymentinstruments/download',
          body: QueryParams,
          method: 'POST',
        };
      },
    }),
  }),
});

export const {
  useLazyGetChequeBookReportsQuery,
  useLazySearchChequeBookReportsQuery,
  useDownloadChequeBookReportsMutation,
} = chequebookApi;
