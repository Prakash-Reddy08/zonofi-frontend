import { Api } from '../api/root-api';
import { createZoFilePrefixRequest, createZoFilePrefixResponse, ListZoFilePrefixRequest, ListZoFilePrefixResponse, updateZoFileRequest, updateZoFileResponse } from './model';

export const ListZoFilePrefixes = Api.injectEndpoints({
  endpoints: (builder) => ({
     listZoFilePrefixes: builder.mutation<ListZoFilePrefixResponse, ListZoFilePrefixRequest>({
          query(arg) {
            const { workspaceId ,...remainParams} = arg;
            const sellerWorkspaceId = workspaceId;
    
            return {
              url: `hub/orgs/api/docs/zo-file/list/${workspaceId}`,
              method: 'POST',
              params: {sellerWorkspaceId},
              body: remainParams,
            };
          },
    }),
    createZoFileObjects: builder.mutation<createZoFilePrefixResponse, createZoFilePrefixRequest>({
          query(arg) {
            const { workspaceId ,...remainParams} = arg;
            const sellerWorkspaceId = workspaceId;
    
            return {
              url: `hub/orgs/api/docs/zo-file/create/${workspaceId}`,
              method: 'POST',
              params: {sellerWorkspaceId},
              body: remainParams,
            };
          },
    }),
    updateZoFileObjects: builder.mutation<updateZoFileResponse, updateZoFileRequest>({
      query(arg) {
        const { workspaceId ,...remainParams} = arg;
        const sellerWorkspaceId = workspaceId;

        return {
          url: `hub/orgs/api/docs/zo-file/file-operations/${workspaceId}`,
          method: 'POST',
          params: {sellerWorkspaceId},
          body: remainParams,
        };
      },
  }),
  }),
});

export const { 
  useListZoFilePrefixesMutation,
  useCreateZoFileObjectsMutation,
  useUpdateZoFileObjectsMutation,
} = ListZoFilePrefixes;
