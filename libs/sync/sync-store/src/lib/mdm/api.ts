import { Api } from '../api';
import {
  BulkImportDataRequest,
  ErpFileUploadRequest,
  ErpFileUploadResponse,
  ListErpUploadsRequest,
  ListErpUploadsResponse,
  BulkImportDataRequestUpload,
  BulkImportDataResponse,
  BulkImportDataResponseUpload,
  GetErpColumnMappingResponse,
  GetErpColumnMappingRequest,
  GetSalesOrderRequest,
  GetSalesOrderResponse,
  UploadWorkspaceDocumentRequest,
  UploadWorkspaceDocumentResponse,
  TriggerSFTPRequest,
  ErpSyncSettingsResponse,
  SyncWorkspaceRequest,
  SyncWorkspaceResponse,
  GetSyncWorkspaceRequest,
  GetSyncWorkspaceResponse,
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
    getUploadBatchUpload: builder.query<
      BulkImportDataResponseUpload,
      BulkImportDataRequestUpload
    >({
      query(arg) {
        return {
          url: `mdm-integration/uploadbatch/details`,
          method: 'GET',
          params: arg?.params,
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
          body: args?.body,
        };
      },
    }),
    getErpSyncSettings: builder.query<
      any,
      {
        params: {
          sellerWorkspaceId: string;
          // erpSystemCode: string;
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
    updateErpSyncSettings: builder.query<
      any,
      {
        params: {
          sellerWorkspaceId: string;
          erpSystemCode: string;
        };
        body: {
          host: string;
          port: number;
          syncType: string;
          frequency: string;
          filesPath: string;
        };
      }
    >({
      query(args) {
        return {
          url: 'mdm-integration/erp-sync/settings',
          method: 'POST',
          params: args?.params,
        };
      },
    }),
    getSalesOrders: builder.mutation<
      GetSalesOrderResponse,
      GetSalesOrderRequest
    >({
      query(arg) {
        return {
          url: `mdm-integration/sales-orders`,
          method: 'GET',
          params: arg?.params,
        };
      },
    }),

    getErpColumnMapping: builder.mutation<
      GetErpColumnMappingResponse,
      GetErpColumnMappingRequest
    >({
      query(arg) {
        return {
          url: `mdm-integration/erp-sync/column-mapping`,
          method: 'GET',
          params: arg?.params,
        };
      },
    }),
    uploadWorkspaceDocuments: builder.mutation<
      UploadWorkspaceDocumentResponse,
      UploadWorkspaceDocumentRequest
    >({
      query(arg) {
        const { params, body } = arg;
        const { workspaceId } = params;
        const url = `mdm-integration/erp-sync/presignedurls/${workspaceId}`;
        return {
          url,
          method: 'POST',
          body,
        };
      },
    }),
    resetAlterId: builder.mutation<
      any,
      {
        params: {
          companyCode: string;
        };
      }
    >({
      query(args) {
        return {
          url: 'mdm-integration/uploadbatch/alter-id/reset',
          method: 'PUT',
          params: args?.params,
        };
      },
    }),
    triggerSFTP: builder.mutation<unknown, TriggerSFTPRequest>({
      query(args) {
        const { params } = args;
        const { workspaceId } = params;
        return {
          url: `mdm-integration/erp-sync/trigger-sftp-sync/${workspaceId}`,
          method: 'POST',
          params: args?.params,
        };
      },
    }),
    updateErpSyncAdvancedSettings: builder.mutation<
      ErpSyncSettingsResponse,
      { params: { sellerWorkspaceId: string } }
    >({
      query(args) {
        return {
          url: '/mdm-integration/erp-sync/settings',
          method: 'GET',
          params: args?.params,
        };
      },
    }),
    syncWorkspace: builder.mutation<
      SyncWorkspaceResponse,
      SyncWorkspaceRequest
    >({
      query(args) {
        const { params, body } = args;
        const { sellerWorkspaceId } = params;
        return {
          url: `mdm-integration/zosync/${sellerWorkspaceId}/settings`,
          method: 'POST',
          body,
        };
      },
    }),
    getSyncWorkspace: builder.query<
      GetSyncWorkspaceResponse,
      GetSyncWorkspaceRequest
    >({
      query(args) {
        const { params } = args;
        const { sellerWorkspaceId } = params;
        return {
          url: `mdm-integration/zosync/${sellerWorkspaceId}/settings`,
          method: 'GET',
        };
      },
    }),
  }),
});

export const {
  useUploadWorkspaceDocumentsMutation,
  useLazyGetUploadBatchDetailsQuery,
  useErpFileUploadMutation,
  useListErpUploadsMutation,
  useLazyGetErpSyncSettingsQuery,
  useUpdateErpSyncSettingsQuery,
  useLazyGetUploadBatchUploadQuery,
  useGetErpColumnMappingMutation,
  useGetSalesOrdersMutation,
  useResetAlterIdMutation,
  useTriggerSFTPMutation,
  useUpdateErpSyncAdvancedSettingsMutation,
  useSyncWorkspaceMutation,
  useLazyGetSyncWorkspaceQuery,
  useGetSyncWorkspaceQuery,
} = erpApi;
