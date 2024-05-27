import { Api } from '../api/root-api';
import {
  UploadWorkspaceDocumentRequest,
  Workspace,
  WorkspacePostRequest,
  DocumentResponse,
  DocumentRequest,
  CreatePrincipalWorkspaceRequest,
  SignedUrlRequest,
  SignedUrlResponse,
} from './model';
import { addWorkspace } from './slice';
import { updateLinkedWorkspaces } from '../linked-workspaces';
import { updateUserProfile } from '../auth/slice';
import { InputItem, ListInputItemOptions, addListInputItems } from '../filter';

export const workspaceApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getWorkspace: builder.query<Workspace[], void>({
      query() {
        return {
          url: `workspaces`,
          method: 'GET',
        };
      },
      providesTags: ['workspace'],
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          const workspaces = data.map((x) => ({
            ...x,
            isInZonoMoney: true,
            isPaymentInvoicesAvailable: true,
          }));
          dispatch(addWorkspace(workspaces));

          data.map(async (workspace) => {
            if (workspace?.principal) {
              workspace?.principal.forEach((principal) => {
                dispatch(
                  updateLinkedWorkspaces({ ...principal, id: principal.id })
                );
              });
              const workspaceData: InputItem[] = workspace?.principal?.map(
                (principal) => ({
                  id: principal?.principalWorkspaceId,
                  value: principal?.spaceName,
                  selected: false,
                  eitherOr: true,
                })
              );
              dispatch(
                addListInputItems({
                  inputItems: workspaceData,
                  key: ListInputItemOptions.principal,
                })
              );
            }
          });
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
    createWorkspace: builder.mutation<Workspace, WorkspacePostRequest>({
      query(arg) {
        return { url: `workspaces`, method: 'POST', body: arg };
      },
    }),
    updateWorkspaceDetails: builder.mutation<any, any>({
      query(arg) {
        return {
          url: 'workspace/details',
          method: 'PUT',
          body: arg,
        };
      },
      invalidatesTags: ['workspace'],
    }),
    updateWorkspaceCredentials: builder.mutation<any, any>({
      query(arg) {
        return {
          url: 'workspace-details/credentials',
          method: 'POST',
          body: arg,
        };
      },
      invalidatesTags: ['workspace'],
    }),
    uploadWorkspaceDocuments: builder.mutation<
      { presignedUrl: string },
      UploadWorkspaceDocumentRequest
    >({
      query(arg) {
        const { workspaceId, ...body } = arg;
        return {
          url: `workspaces/documents/${workspaceId}`,
          method: 'POST',
          body: body,
        };
      },
    }),
    getDocuments: builder.query<DocumentResponse[], DocumentRequest>({
      query(arg) {
        const { workspaceId, ...params } = arg;
        return {
          url: `workspaces/documents/${workspaceId}`,
          method: 'GET',
          params: params,
        };
      },
    }),
    getSignedUrlList: builder.query<SignedUrlResponse[], SignedUrlRequest>({
      query(arg) {
        return {
          url: `signUrl/list`,
          method: 'GET',
          params: arg,
        };
      },
    }),
    deleteDocument: builder.query<DocumentResponse[], DocumentRequest>({
      query(arg) {
        const { workspaceId, ...params } = arg;
        return {
          url: `workspaces/documents/delete/${workspaceId}`,
          method: 'GET',
          params: params,
        };
      },
      async onQueryStarted(request, { dispatch, queryFulfilled }) {
        queryFulfilled
          .then(() => {
            dispatch(updateUserProfile(''));
          })
          .catch((x) => {
            console.error(x);
          });
      },
    }),
    createPrincipalWorkspace: builder.mutation<
      any,
      CreatePrincipalWorkspaceRequest
    >({
      query(arg) {
        return {
          url: 'admin/principal/workspace',
          method: 'POST',
          body: arg,
        };
      },
    }),
  }),
});

export const {
  useLazyGetWorkspaceQuery,
  useCreateWorkspaceMutation,
  useUpdateWorkspaceCredentialsMutation,
  useUpdateWorkspaceDetailsMutation,
  useUploadWorkspaceDocumentsMutation,
  useLazyGetDocumentsQuery,
  useGetDocumentsQuery,
  useLazyDeleteDocumentQuery,
  useCreatePrincipalWorkspaceMutation,
  useLazyGetSignedUrlListQuery,
} = workspaceApi;
