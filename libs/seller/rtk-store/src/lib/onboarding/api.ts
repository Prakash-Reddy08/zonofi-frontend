import { Api } from '../api/root-api';
import { updateUser } from '../auth';
import {
  CreateUserRequest,
  CreateUserResponse,
  InviteViaEmailResponse,
  InviteViaEmailRequest,
  ERPResponse,
  ERPRequest,
  ShareInviteResponse,
  ShareInviteRequest,
  CreateSellerRequest,
  GSTDetailsResponse,
  BusinessPlanDetailsResponse,
  PaymentStatusReq,
  PaymentStatusRes,
} from './model';

export const onboardingApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createUser: builder.mutation<CreateUserResponse, CreateUserRequest>({
      query(params) {
        return { url: `users`, method: 'PUT', body: params };
      },
      async onQueryStarted(id, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(updateUser(data));
        } catch (err) {
          console.log(err, 'dispatchErr');
        }
      },
    }),
    inviteViaEmail: builder.mutation<
      InviteViaEmailResponse,
      InviteViaEmailRequest
    >({
      query(params: InviteViaEmailRequest) {
        const { senderWorkspaceId } = params;
        return {
          url: `send/principalinvites/email/${senderWorkspaceId}`,
          method: 'POST',
          body: params,
        };
      },
    }),
    getGSTDetails: builder.query<any, string>({
      query(arg) {
        return { url: `/gst/${arg}`, method: 'GET' };
      },
    }),
    validateGSTDetails: builder.query<GSTDetailsResponse, string>({
      query(arg) {
        return { url: `/hub/orgs/api/gst/validate/${arg}`, method: 'GET' };
      },
    }),
    addErpDetails: builder.mutation<ERPResponse, ERPRequest>({
      query(arg) {
        const { workspaceId, ...body } = arg;
        return {
          url: `erp-details/${workspaceId}`,
          method: 'POST',
          body: body,
        };
      },
    }),
    getShareInvite: builder.query<ShareInviteResponse, ShareInviteRequest>({
      query(arg) {
        return {
          url: `invite/${arg.customerId}`,
          method: 'GET',
          params: arg.params,
        };
      },
    }),
    createSeller: builder.mutation<any, CreateSellerRequest>({
      query(arg) {
        return {
          url: 'seller/self-onboarding',
          method: 'POST',
          body: arg,
        };
      },
    }),
    getBusinessPlanDetails: builder.query<BusinessPlanDetailsResponse, void>({
      query() {
        return {
          url: '/rewards-vault/api/billing/plans',
          method: 'GET',
        };
      },
    }),
    getPaymentStatus: builder.query<PaymentStatusRes, PaymentStatusReq>({
      query(args) {
        const { hostedPageId } = args.params;
        return {
          url: '/rewards-vault/api/billing/payment/status',
          method: 'GET',
          params: { hostedPageId },
        };
      },
    }),
  }),
});

export const {
  useCreateUserMutation,
  useInviteViaEmailMutation,
  useLazyGetGSTDetailsQuery,
  useLazyValidateGSTDetailsQuery,
  useAddErpDetailsMutation,
  useLazyGetShareInviteQuery,
  useCreateSellerMutation,
  useLazyGetBusinessPlanDetailsQuery,
  useLazyGetPaymentStatusQuery,
} = onboardingApi;
