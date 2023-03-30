import {
  Api,
  updateLinkedWorkspaces,
  useLazyGetInvoiceListQuery,
  useLazyGetKycDetailsQuery,
} from '../../lib';
import { Workspace, WorkspacePostRequest } from './model';
import { updateChannels } from '../channels';
import { addWorkspace } from './slice';
import _ from 'lodash';
import { KYCStatus } from '@zonofi/shared';
import moment from 'moment';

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
          const [getKycDetails, kycResponse] = useLazyGetKycDetailsQuery();
          const [getInvoiceList, invoiceResponse] =
            useLazyGetInvoiceListQuery();
          data.map(async (x) => {
            await getKycDetails({ workspaceId: x.id, includeStep: true });
            if (kycResponse.isSuccess && kycResponse.data) {
              x = {
                ...x,
                isInZonoMoney:
                  kycResponse.data.kycStatus === KYCStatus.APPROVED,
              };
            }
            if (x.isInZonoMoney) {
              const payloadInvoice = {
                endDate: `${moment()
                  .endOf('year')
                  .format('YYYY-MM-DD')} 23:59:59`,
                startDate: `${moment()
                  .startOf('year')
                  .format('YYYY-MM-DD')} 00:00:00`,
                isNoNeedToDispatch: true,
                pageNo: 1,
                pageSize: 1,
                workspaceId: x.id,
              };
              await getInvoiceList(payloadInvoice);
              if (invoiceResponse.isSuccess && invoiceResponse.data) {
                x = {
                  ...x,
                  isPaymentInvoicesAvailable:
                    invoiceResponse.data.totalInvoices > 0,
                };
              }
            }
            return x;
          });
          dispatch(addWorkspace(data));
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
  }),
});

export const {
  useLazyGetWorkspaceQuery,
  useCreateWorkspaceMutation,
  useUpdateWorkspaceCredentialsMutation,
  useUpdateWorkspaceDetailsMutation,
} = workspaceApi;
