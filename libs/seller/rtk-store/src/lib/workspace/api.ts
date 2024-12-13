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
  Principal,
  CreatePrincipalWorkspaceResponse,
} from './model';
import { addWorkspace } from './slice';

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
          const getProfilePic = async (workspaceId: string) => {
            try {
              const response = await dispatch(
                workspaceApi.endpoints.getDocuments.initiate({
                  workspaceId,
                  sequenceNo: '1',
                  subType: 'passport_photo',
                  entityId: workspaceId,
                  documentType: 'customer',
                })
              );
              const profileUrl = response.data?.[0]?.url;
              return profileUrl;
            } catch (error) {
              console.log('get profile pic error: ', error);
              return undefined;
            }
          };

          const updatePrincipal = async (principal: Principal) => {
            let updatedPrincipal = principal;
            const principalWorkspaceId = principal?.principalWorkspaceId;
            const profilePic = await getProfilePic(principalWorkspaceId);
            if (profilePic) updatedPrincipal = { ...principal, profilePic };
            return updatedPrincipal;
          };

          const updateWorkspace = async (workspace: Workspace) => {
            let updatedWorkspace = workspace;
            const workspaceId = workspace?.id;
            const profilePic = await getProfilePic(workspaceId);
            if (profilePic)
              updatedWorkspace = { ...updatedWorkspace, profilePic };
            if (workspace.principal?.length) {
              const principals = workspace.principal;
              const updatedPrincipals = await Promise.all(
                principals.map(updatePrincipal)
              );
              updatedWorkspace = {
                ...updatedWorkspace,
                principal: updatedPrincipals,
              };
            }
            return updatedWorkspace;
          };

          const updatedWorkspaces = await Promise.all(
            data.map(updateWorkspace)
          );
          dispatch(addWorkspace(updatedWorkspaces));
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
    qrCodeWorkspaceDocuments: builder.mutation<
      { presignedUrl: string },
      UploadWorkspaceDocumentRequest
    >({
      query(arg) {
        const { workspaceId, ...body } = arg;
        return {
          url: `workspaces/documents/v3/${workspaceId}`,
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
          method: 'POST',
          params: params,
        };
      },
    }),
    createPrincipalWorkspace: builder.mutation<
      CreatePrincipalWorkspaceResponse,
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
  useQrCodeWorkspaceDocumentsMutation,
  useLazyGetDocumentsQuery,
  useGetDocumentsQuery,
  useLazyDeleteDocumentQuery,
  useCreatePrincipalWorkspaceMutation,
  useLazyGetSignedUrlListQuery,
} = workspaceApi;
