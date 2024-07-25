import { Api } from '../api';
import {
  BulkImportDataRequest,
  BulkImportDataResponse,
  BulkImportResponse,
  BulkUploadRequest,
  ErpFileUploadRequest,
  ErpUploadBatchDetailsRequest,
  ErpUploadBatchDetailsResponse,
  ListErpUploadsRequest,
  ListErpUploadsResponse,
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
    getBulkImportData: builder.query<
      BulkImportDataResponse,
      BulkImportDataRequest
    >({
      query(arg) {
        return {
          url: `mdm-integration/uploadbatch/details/${arg?.uploadBatchId}`,
          method: 'GET',
          params: arg,
        };
      },
    }),
    getBulkImports: builder.query<
      BulkImportResponse,
      { companyCode: string; pageNo: number; pageSize: number }
    >({
      query(arg) {
        return {
          url: `mdm-integration/uploadbatch/history`,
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
    listErpUploads: builder.mutation<
      ListErpUploadsResponse,
      ListErpUploadsRequest
    >({
      query(args) {
        return {
          url: `mdm-integration/erp-sync/history/${args?.workspaceId}`,
          method: 'POST',
          params: args?.params,
        };
      },
    }),
    erpUploadBatchDetails: builder.mutation<
      ErpUploadBatchDetailsResponse,
      ErpUploadBatchDetailsRequest
    >({
      query(args) {
        return {
          url: `mdm-integration/erp-sync/details/${args?.uploadBatchId}`,
          method: 'POST',
          params: args?.params,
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
  useListErpUploadsMutation,
  useErpUploadBatchDetailsMutation,
} = bulkImportApi;
