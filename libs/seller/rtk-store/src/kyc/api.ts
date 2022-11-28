import { Api } from '../api';

export const kycApi = Api.injectEndpoints({
  endpoints: (builder) => ({
    updateAadharDetails: builder.mutation<void, void>({
      query() {
        return { url: `invoiceservice/kyc/aadhar`, method: 'POST' };
      },
    }),
  }),
});
