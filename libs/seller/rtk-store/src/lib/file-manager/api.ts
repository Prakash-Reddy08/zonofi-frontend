import { Api } from '../api/root-api';
import {
  createZoFilePrefixRequest,
  createZoFilePrefixResponse,
  ListZoFilePrefixRequest,
  ListZoFilePrefixResponse,
  updateZoFileRequest,
  updateZoFileResponse,
} from './model';

export const ListZoFilePrefixes = Api.injectEndpoints({
  endpoints: (builder) => ({
    listZoFilePrefixes: builder.mutation<
      ListZoFilePrefixResponse,
      ListZoFilePrefixRequest
    >({
      query(args) {
        return {
          url: `hub/orgs/api/docs/zo-file/list/${args.params.sellerWorkspaceId}`,
          method: 'POST',
          params: args.params,
          body: args.body,
        };
      },
    }),
    createZoFileObjects: builder.mutation<
      createZoFilePrefixResponse,
      createZoFilePrefixRequest
    >({
      query(args) {
        return {
          url: `hub/orgs/api/docs/zo-file/create/${args.params.sellerWorkspaceId}`,
          method: 'POST',
          params: args.params,
          body: args.body,
        };
      },
    }),
    updateZoFileObjects: builder.mutation<
      updateZoFileResponse,
      updateZoFileRequest
    >({
      query(args) {
        return {
          url: `hub/orgs/api/docs/zo-file/file-operations/${args.params.sellerWorkspaceId}`,
          method: 'POST',
          params: args.params,
          body: args.body,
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
