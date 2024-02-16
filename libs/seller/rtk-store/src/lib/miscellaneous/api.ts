import { Api } from '../api';
import { BulkImportDataResponse, BulkUploadRequest } from './model';

export const miscellaneousApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    bulkUpload: builder.mutation<any, BulkUploadRequest>({
      query(args) {
        return {
          url: `mdm-integration/uploadbatch`,
          method: 'POST',
          body: args,
        };
      },
    }),

    getBulkImportData: builder.query<BulkImportDataResponse, any>({
      query(arg) {
        return {
          url: `mdm-integration/uploadbatch/allRecordsOfUploadedBatch`,
          method: 'GET',
          params: arg,
        };
      },
    }),

    getBulkImports: builder.query<any, any>({
      query(arg) {
        return {
          url: `mdm-integration/uploadbatch/allUploadedBatches`,
          method: 'GET',
          params: arg,
        };
      },
    }),
  }),
});
export const {
  useBulkUploadMutation,
  useLazyGetBulkImportsQuery,
  useLazyGetBulkImportDataQuery,
  useGetBulkImportDataQuery,
} = miscellaneousApi;
