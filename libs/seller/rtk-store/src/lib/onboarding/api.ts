import { Api } from '../../lib';
import { 
  CreateUserRequest, 
  CreateUserResponse, 
  InviteViaEmailResponse, 
  InviteViaEmailRequest
} from './model';

export const onboardingApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createUser: builder.mutation<CreateUserResponse, CreateUserRequest>({
      query(params) {
        return { url: `users`, method: 'PUT', body: params };
      },
    }),
    InviteViaEmail: builder.mutation<InviteViaEmailResponse, InviteViaEmailRequest>({
      query(params: InviteViaEmailRequest) {
        return { 
          url: `send/principalinvites/email`, 
          method: 'POST', 
          body: params 
        };
      },
    }),
  }),
});

export const { 
  useCreateUserMutation,
  useInviteViaEmailMutation,
} = onboardingApi;
