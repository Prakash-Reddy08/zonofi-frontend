import { Api } from '../api';
import {
  BulkImportDataRequest,
  BulkImportDataResponse,
  BulkImportListRequest,
  BulkImportListResponse,
  BulkUploadRequest,
  DownloadErpFileRequest,
  DownloadErpFileResponse,
  ERPUploadBatchUpdateRequest,
  ERPUploadBatchUpdateResponse,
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
    getBulkImportsList: builder.query<
      BulkImportListResponse,
      BulkImportListRequest
    >({
      query(arg) {
        return {
          url: `mdm-integration/uploadbatch/history`,
          method: 'GET',
          params: arg,
        };
      },
    }),
    getBulkImports: builder.query<any, { companyCode: string }>({
      query(arg) {
        return {
          url: `mdm-integration/uploadbatch/allUploadedBatches`,
          method: 'GET',
          params: arg,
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
          params: arg?.params,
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
    downloadErpUploadedFile: builder.mutation<
      DownloadErpFileResponse,
      DownloadErpFileRequest
    >({
      query(arg) {
        return {
          url: `mdm-integration/erp-sync/details/download/${arg?.id}`,
          params: arg?.params,
          method: 'POST',
        };
      },
    }),
    erpUploadBatchDetails: builder.mutation<
      ErpUploadBatchDetailsResponse,
      ErpUploadBatchDetailsRequest
    >({
      query(args) {
        return {
          url: `mdm-integration/erp-sync/details/${args?.erpBatchId}`,
          method: 'POST',
          params: args?.params,
        };
      },
    }),
    erpUploadBatchUpdate: builder.mutation<
      ERPUploadBatchUpdateResponse,
      ERPUploadBatchUpdateRequest
    >({
      query(arg) {
        return {
          url: `mdm-integration/uploadbatch/update/${arg?.uploadBatchId}`,
          method: 'POST',
          params: arg?.params,
          body: arg?.body,
        };
      },
    }),
  }),
});

export const {
  useBulkUploadMutation,
  useLazyGetBulkImportsListQuery,
  useLazyGetBulkImportDataQuery,
  useErpFileUploadMutation,
  useListErpUploadsMutation,
  useErpUploadBatchDetailsMutation,
  useErpUploadBatchUpdateMutation,
  useDownloadErpUploadedFileMutation,
  useLazyGetBulkImportsQuery,
} = bulkImportApi;
