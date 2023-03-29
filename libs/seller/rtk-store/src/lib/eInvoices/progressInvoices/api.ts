import { Api } from "../../api";
import {    
  UploadInvoicesResponse,
  UploadInvoicesRequest
} from './model'

export const progressInvoicesApi = Api.injectEndpoints({
    endpoints: (builder) => ({
      uploadInvoices: builder.query<UploadInvoicesResponse, UploadInvoicesRequest>({
        query(params: UploadInvoicesRequest ) {
        const {workspaceId, onSuccess,  ...otherParams} = params
        return {
          url: `invoiceservice/upload/einvoices/batch/${workspaceId}`,
          body: otherParams,
          method: 'POST',
        };
      },
      transformResponse: (response, meta, arg) => {
        const {workspaceId, onSuccess, ...otherParams} = arg
        return {
          file: otherParams,
          onSuccess: onSuccess,
          invoices: response,
        };
      },
    }),
  }),
});

  export const {
    useUploadInvoicesQuery,
    useLazyUploadInvoicesQuery,
  } = progressInvoicesApi