import { Api } from '../api';
import {
  BulkImportDataRequest,
  BulkImportDataResponse,
  ErpFileUploadRequest,
  ErpFileUploadResponse,
  ListErpUploadsRequest,
  ListErpUploadsResponse,
} from './model';

export const erpApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getUploadBatchDetails: builder.query<
      BulkImportDataResponse,
      BulkImportDataRequest
    >({
      query(arg) {
        return {
          url: `mdm-integration/uploadbatch/details/${arg?.uploadBatchId}`,
          method: 'POST',
          params: arg?.params,
          body: arg?.body,
        };
      },
    }),
    erpFileUpload: builder.mutation<
      ErpFileUploadResponse,
      ErpFileUploadRequest
    >({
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
    getErpSyncSettings: builder.query<
      any,
      {
        params: {
          sellerWorkspaceId: string;
          erpSystemCode: string;
        };
      }
    >({
      query(args) {
        return {
          url: 'mdm-integration/erp-sync/settings',
          method: 'GET',
          params: args?.params,
        };
      },
    }),
  }),
});

export const {
  useLazyGetUploadBatchDetailsQuery,
  useErpFileUploadMutation,
  useListErpUploadsMutation,
} = erpApi;
