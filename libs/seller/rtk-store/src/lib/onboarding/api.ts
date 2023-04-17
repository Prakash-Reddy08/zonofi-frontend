import { Api, updateUser } from '../../lib';
import {
  CreateUserRequest,
  CreateUserResponse,
  InviteViaEmailResponse,
  InviteViaEmailRequest,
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
        return {
          url: `send/principalinvites/email`,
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
  }),
});

export const {
  useCreateUserMutation,
  useInviteViaEmailMutation,
  useLazyGetGSTDetailsQuery,
} = onboardingApi;
