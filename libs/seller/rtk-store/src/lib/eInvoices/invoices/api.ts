import { Api } from "../../api";
import {
    GetInvoicesRequest,
    GetInvoicesResponse,
    AuthorizationTokenResponse,
    AuthorizationTokenRequest,
} from './model'

export const eInvoicesApi = Api.injectEndpoints({
    endpoints: (builder) => ({
      getInvoicesFromServer: builder.query<unknown, GetInvoicesRequest>({
      query(params: GetInvoicesRequest ) {
          const {workspaceId,  ...otherParams} = params
        return {
          url: `invoiceservice/invoices/${workspaceId}`,
          body: otherParams,
          method: 'GET',
        };
      },
      transformResponse: (response: GetInvoicesResponse, meta, arg) => {
        return {
          invoices: response,
          pageNo: arg.pageNo,
          sortBy: arg.sortBy,
        };
      },
    }),
    getAuthorizationToken: builder.query<AuthorizationTokenResponse, AuthorizationTokenRequest>({
      query(params) {
          const {workspaceId} = params
        return {
          url: `login/${workspaceId}`,
          method: 'GET',
        };
      },
      transformResponse: (response: AuthorizationTokenResponse, meta, arg) => {
        return {
          token: response?.token,
          userId: arg.userId,
        };
      },
    }),
  }),
});

  export const {
    useGetInvoicesFromServerQuery,
    useLazyGetInvoicesFromServerQuery,
  } = eInvoicesApi