import { Api } from '../api';
import { CreateSupportUserRequest } from './model';

export const superAdminApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    createSupportUser: builder.mutation<any, CreateSupportUserRequest>({
      query(body) {
        return {
          url: `admin/user`,
          method: 'POST',
          body: body,
        };
      },
    }),
  }),
});
export const { useCreateSupportUserMutation } = superAdminApi;
