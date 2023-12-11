import { Api } from '../api';
import {
  DocumentRequest,
  DocumentResponse,
  Principal,
  UploadWorkspaceDocumentRequest,
  Workspace,
  WorkspacePostRequest,
} from './model';
import { updateChannels } from '../channels';
import { invoiceApi } from '../invoice';
import { addWorkspace } from './slice';
import { updateLinkedWorkspaces } from '../linked-workspaces';

export const workspaceApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getWorkspace: builder.query<Workspace[], void>({
      query() {
        return {
          url: `workspaces`,
          method: 'GET',
        };
      },
      providesTags: ['Workspaces'],
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          const updatePrincipal = async (principal: Principal) => {
            try {
              const res = await dispatch(
                invoiceApi?.endpoints?.getCustomerInvoices?.initiate({
                  sellerWorkspaceId: principal?.principalWorkspaceId,
                  inviteId: principal?.inviteId,
                })
              ).unwrap();
              const updatedPrincipal = {
                ...principal,
                customerCode: res?.customers[0]?.customerCode,
              };
              return updatedPrincipal;
            } catch (err) {
              console.error(err);
              return principal; // Return the original principal in case of an error
            }
          };

          const updateWorkspace = async (workspace: Workspace) => {
            if (workspace?.principal?.length){
            const updatedPrincipals = await Promise.all(
              workspace.principal.map(updatePrincipal)
            );

            return {
              ...workspace,
              isInZonoMoney: true,
              isPaymentInvoicesAvailable: true,
              principal: updatedPrincipals,
            };}
            else return workspace
          };

          const updatedWorkspaces = await Promise.all(
            data.map(updateWorkspace)
          );
          dispatch(addWorkspace(updatedWorkspaces));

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
} = workspaceApi;
