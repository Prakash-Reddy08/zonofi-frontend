import { Api } from '../api/root-api';
import _ from 'lodash';
import {
  FetchReturnOrdersResponse,
  GetReturnsRequest,
  FetchReturnOrderDetailsResponse,
  GetReturnOrderRequest,
  BatchSearchRequest,
  BatchSearchResponse,
  CreateReturnRequest,
  ReturnOrder,
  SubmitReturnRequest,
  DeleteReturnRequest,
  UpdateReturnRequest,
  UploadReturnFileRequest,
  UploadReturnFileResponse,
} from './model';
import { ListInputItemOptions, addListInputItems } from '../filter';

export const returnsApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getReturns: builder.mutation<
      FetchReturnOrdersResponse,
      {
        body: GetReturnsRequest;
        workSpaceId: string;
        dispatchFilters?: boolean;
      }
    >({
      query: (args) => ({
        url: `claims/return-orders/list/${args.workSpaceId}`,
        method: 'POST',
        body: args.body,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            if (request?.dispatchFilters) {
              const importSourcesInputItems =
                response?.data?.importSources?.map((x, i) => {
                  return {
                    id: i,
                    value: x.importSource,
                    selected: false,
                  };
                });
              dispatch(
                addListInputItems({
                  inputItems: importSourcesInputItems,
                  key: ListInputItemOptions.importSources,
                })
              );

              const allStatusInputItems = response?.data?.allStatus?.map(
                (x, i) => {
                  return {
                    id: i,
                    value: x.status,
                    selected: false,
                  };
                }
              );
              dispatch(
                addListInputItems({
                  inputItems: allStatusInputItems,
                  key: ListInputItemOptions.returnStatus,
                })
              );

              const cfaIdsInputItems = response?.data?.cfaIds
                ?.filter((cfa) => cfa.cfaName)
                ?.map((x, i) => {
                  return {
                    id: x.cfaId,
                    value: x.cfaName,
                    selected: false,
                  };
                });
              dispatch(
                addListInputItems({
                  inputItems: cfaIdsInputItems,
                  key: ListInputItemOptions.cfa,
                })
              );
            }
          })
          .catch((error) => console.log(error));
      },
    }),
    getReturnDetails: builder.mutation<
      FetchReturnOrderDetailsResponse,
      { body: GetReturnOrderRequest; workSpaceId: string, dispatchFilters?: boolean }
    >({
      query: (args) => ({
        url: `claims/return-orders/details/${args.workSpaceId}`,
        method: 'POST',
        body: args.body,
      }),
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then((response) => {
            if (request?.dispatchFilters) {
              const batchNumbersInputList =
                response?.data?.batchNumberList?.map((x, i) => {
                  return {
                    id: i,
                    value: x,
                    selected: false,
                  };
                });
              dispatch(
                addListInputItems({
                  inputItems: batchNumbersInputList,
                  key: ListInputItemOptions.batchNumbers,
                })
              );

              const allStatusInputItems = response?.data?.statusList?.map(
                (x, i) => {
                  return {
                    id: i,
                    value: x,
                    selected: false,
                  };
                }
              );
              dispatch(
                addListInputItems({
                  inputItems: allStatusInputItems,
                  key: ListInputItemOptions.returnStatus,
                })
              );
            }
          })
          .catch((error) => console.log(error));
      },
    }),
    batchSearch: builder.mutation<BatchSearchResponse[], BatchSearchRequest>({
      query(arg) {
        const { sellerWorkspace, ...body } = arg;
        return {
          url: `claims/batch/${sellerWorkspace}/search/`,
          body: body,
          method: 'POST',
        };
      },
    }),
    createReturn: builder.mutation<
      { returnOrder: ReturnOrder; errors: [] },
      CreateReturnRequest
    >({
      query(arg) {
        const { sellerWorkspace, ...body } = arg;
        return {
          url: `claims/return-orders/${sellerWorkspace}`,
          body: body,
          method: 'POST',
        };
      },
    }),
    submitReturnByCustomer: builder.mutation<ReturnOrder, SubmitReturnRequest>({
      query(arg) {
        const { sellerWorkspace, ...body } = arg;
        return {
          url: `claims/return-orders/update/bycustomer/${sellerWorkspace}`,
          body: body,
          method: 'POST',
        };
      },
    }),
    deleteReturn: builder.mutation<any, DeleteReturnRequest>({
      query(arg) {
        const { sellerWorkspace, ...body } = arg;
        return {
          url: `claims/return-orders/${sellerWorkspace}`,
          body: body,
          method: 'DELETE',
        };
      },
    }),
    getManualReturns: builder.mutation<
      FetchReturnOrdersResponse,
      {
        sellerWorkspaceId: string;
        customerId: string;
        userType: string;
      }
    >({
      query(arg) {
        const { sellerWorkspaceId, ...params } = arg;
        const body = {
          ...params,
          filters: {
            importSources: ['manual'],
            status: ['DRAFT'],
          },
          pageNo: 1,
          pageSize: 10,
        };
        return {
          url: `claims/return-orders/list/${sellerWorkspaceId}`,
          method: 'POST',
          body: body,
        };
      },
    }),
    updateReturn: builder.mutation<any, UpdateReturnRequest>({
      query(args) {
        const { sellerWorkspaceId, ...body } = args;
        return {
          url: `claims/return-orders/update/return-order/${sellerWorkspaceId}`,
          method: 'POST',
          body: body,
        };
      },
    }),
    uploadReturnFile: builder.mutation<
      UploadReturnFileResponse,
      {
        principalWorkspaceId: string;
        params: UploadReturnFileRequest;
        body: FormData;
      }
    >({
      query: (args) => ({
        url: `/claims/return-orders/upload/${args.principalWorkspaceId}`,
        method: 'POST',
        params: args.params,
        body: args.body,
      }),
    }),
  }),
});

export const {
  useBatchSearchMutation,
  useCreateReturnMutation,
  useGetReturnsMutation,
  useGetReturnDetailsMutation,
  useSubmitReturnByCustomerMutation,
  useDeleteReturnMutation,
  useGetManualReturnsMutation,
  useUpdateReturnMutation,
  useUploadReturnFileMutation
} = returnsApi;
