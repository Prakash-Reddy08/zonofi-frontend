import { Api, store, updateUser } from '../../lib';
import {
  PrincipalInvite,
  PrincipalInviteResponse,
  TeamInvite,
  TeamInviteResponse,
  AcceptInviteResponse,
  CustomerInviteResponse,
  PrincipalInviteObject,
} from './model';

export const inviteApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    getTeamInvite: builder.query<TeamInvite[], void>({
      query() {
        return {
          url: `teamInvite`,
          method: 'GET',
        };
      },
      transformResponse: (response: TeamInviteResponse) => {
        return response.teamInvites;
      },
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          let user = store.getState().userAuth.userData;
          user = { ...user, teamInviteId: data[0].id };
          dispatch(updateUser(user));
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
    getPrincipalInvite: builder.query<PrincipalInvite[], void>({
      query() {
        return { url: `principalinvite`, method: 'GET' };
      },
      transformResponse: (response: PrincipalInviteResponse) => {
        return response.principalInvites;
      },
    }),
    acceptTeamInvite: builder.mutation<AcceptInviteResponse, string>({
      query(teamMemberId) {
        return {
          url: `teaminvite/accept/${teamMemberId}`,
          method: 'PUT',
        };
      },
    }),
    acceptPrincipalInvite: builder.mutation<
      AcceptInviteResponse,
      { inviteId: string; workspaceId: string }
    >({
      query(params) {
        return {
          url: `accept/principalinvite/${params.inviteId}`,
          method: 'PUT',
          body: { invitedWorkspaceId: params.workspaceId },
        };
      },
    }),
    getCustomerInviteDetails: builder.query<CustomerInviteResponse, string>({
      query: (id) => ({
        url: `invite/${id}`,
        method: 'GET',
      }),
    }),
    sendPrincipalInvite: builder.mutation<PrincipalInviteObject, any>({
      query(arg) {
        return {
          url: 'send/principalinvites',
          method: 'POST',
          body: arg,
        };
      },
      transformResponse: (data: any) => {
        return {
          address: null,
          businessPAN: data.inviteDetails.businessPAN,
          companyName: data.inviteDetails.companyName,
          createdDate: data.inviteDetails.createdDate,
          customerGroups: data.customerGroup,
          distributorCode: data.inviteDetails.distributorCode,
          gstin: data.inviteDetails.gstin,
          physicalAddress: JSON.stringify(data.inviteDetails.physicalAddress),
          postalCode: data.inviteDetails.postalCode,
          profilePic: null,
          senderUserId: data.senderUserId,
          senderWorkspaceId: data.senderWorkspaceId,
          spaceName: null,
          status: data.status,
          success: data.success,
          updatedDate: data.inviteDetails.updatedDate,
          workspaceMembersCount: 0,
          name: data.inviteDetails.name,
          phone: data.phone,
          id: data.inviteDetails.inviteId,
          stateId: data.inviteDetails.stateId,
          countryId: data.inviteDetails.countryId,
          email: data.inviteDetails.email,
          cityName: data.inviteDetails.cityName,
        };
      },
    }),
    reInviteCustomer: builder.mutation<any, any>({
      query(arg) {
        return {
          url: 'customers/reinvite',
          method: 'POST',
          body: arg,
        };
      },
    }),
    inviteUploadedCustomer: builder.mutation<any, string>({
      query(arg) {
        return {
          url: `customers/${arg}`,
          method: 'PUT',
          body: { status: 'P' },
        };
      },
    }),
  }),
});

export const {
  useLazyGetTeamInviteQuery,
  useLazyGetPrincipalInviteQuery,
  useAcceptTeamInviteMutation,
  useAcceptPrincipalInviteMutation,
  useLazyGetCustomerInviteDetailsQuery,
  useSendPrincipalInviteMutation,
  useReInviteCustomerMutation,
  useInviteUploadedCustomerMutation,
} = inviteApi;
