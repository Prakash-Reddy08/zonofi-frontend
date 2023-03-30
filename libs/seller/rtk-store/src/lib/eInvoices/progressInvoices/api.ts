import { Api } from "../../api";
import {    
  UploadInvoicesResponse,
  UploadInvoicesRequest,
  UpdatedInv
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
      transformResponse: (response: any, meta, arg) => {
        const {workspaceId, onSuccess, ...otherParams} = arg
        const file: any = otherParams
        const modifiedInvoices = response.map((invoice: any, index: number) => {
          const filename = file.name;
          const updatedInv: UpdatedInv = {
            id: `${filename}_${file.data[index].DocDtls.No}`,
            status: invoice.success ? 'S' : 'F',
          };
          if (!invoice.success) {
            updatedInv['errors'] = invoice.result;
          }
          return updatedInv;
        });
        onSuccess()
        return modifiedInvoices;
      },
    }),
  }),
});

  export const {
    useUploadInvoicesQuery,
    useLazyUploadInvoicesQuery,
  } = progressInvoicesApi