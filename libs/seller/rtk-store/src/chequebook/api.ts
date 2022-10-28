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
      { workspaceId: string; params: QueryParams }
    >({
      query: (arg) => {
        return {
          url: `paymentinstruments/download/${arg.workspaceId}`,
          body: arg.params,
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
