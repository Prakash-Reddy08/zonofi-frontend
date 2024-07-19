import { Api } from '../api';
import {
  BulkImportDataResponse,
  BulkImportResponse,
  BulkUploadRequest,
  ErpFileUploadRequest,
} from './model';

export const bulkImportApi = Api.injectEndpoints({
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
    getBulkImports: builder.query<BulkImportResponse, { companyCode: string }>({
      query(arg) {
        return {
          url: `mdm-integration/uploadbatch/allUploadedBatches`,
          method: 'GET',
          params: arg,
        };
      },
    }),
    erpFileUpload: builder.mutation<any, ErpFileUploadRequest>({
      query(args) {
        return {
          url: `mdm-integration/erp-sync/file-upload/${args?.workspaceId}`,
          method: 'POST',
          params: args?.params,
          body: args?.body,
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
  useErpFileUploadMutation,
} = bulkImportApi;
