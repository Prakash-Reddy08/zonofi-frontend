import { Api } from '../api';
import { BulkUploadRequest } from './model';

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
  }),
});
export const { useBulkUploadMutation } = miscellaneousApi;
