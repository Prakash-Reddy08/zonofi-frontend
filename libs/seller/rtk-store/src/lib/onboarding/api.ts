import { Api, CreateUserRequest, CreateUserResponse } from '../../lib';

export const onboardingApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createUser: builder.mutation<CreateUserResponse, CreateUserRequest>({
      query(params) {
        return { url: `users`, method: 'PUT', body: params };
      },
    }),
  }),
});

export const { useCreateUserMutation } = onboardingApi;
