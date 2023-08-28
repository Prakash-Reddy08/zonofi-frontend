import { Api } from '../api/root-api';
import { addWorkspace, updateLinkedWorkspaces } from '@zonofi/seller-rtk-store';
import {
  UploadWorkspaceDocumentRequest,
  Workspace,
  WorkspacePostRequest,
  DocumentResponse,
  DocumentRequest,
} from './model';
import { updateChannels } from '../channels';
import _ from 'lodash';

export const workspaceApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getWorkspace: builder.query<Workspace[], void>({
      query() {
        return {
          url: `workspaces`,
          method: 'GET',
        };
      },
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          const workspaces = data.map((x) => ({
            ...x,
            isInZonoMoney: true,
            isPaymentInvoicesAvailable: true,
          }));
          dispatch(addWorkspace(workspaces));
          // if (!_.isEmpty(store.getState().workspace.workspaces)) {
          //   const workspaceIds = data.map((x) => x.id);
          //   let workspaces = store.getState().workspace.workspaces;
          //   console.log(workspaces, 'workspaces');
          //   workspaces = workspaces.map((x) =>
          //     workspaceIds.includes(x.id)
          //       ? { ...x, ...data.find((y) => y.id === x.id) }
          //       : x
          //   );
          //   dispatch(addWorkspace(workspaces));
          // } else {
          //   dispatch(addWorkspace(data));
          // }
          data.map(async (workspace) => {
            //defaultChannels
            if (workspace?.channels) {
              await dispatch(updateChannels(workspace.channels));
            }
            //principalChannels
            if (workspace?.principal) {
              workspace?.principal.map((principal) => {
                if (principal?.channels) {
                  dispatch(updateChannels(principal.channels));
                }
                dispatch(
                  updateLinkedWorkspaces({ ...principal, id: principal.id })
                );
              });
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
    }),
    updateWorkspaceCredentials: builder.mutation<any, any>({
      query(arg) {
        return {
          url: 'workspace-details/credentials',
          method: 'POST',
          body: arg,
        };
      },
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
} = workspaceApi;
