import { SendOtpResponse, UserAuthResponse } from '.';
import { zonoApi } from '../api';

interface sendOtpParams {
  mobileNumber: string;
}

interface verifyOtpParams {
  mobileNumber: string;
  otp: string;
}

interface UserAuthMutationResponse extends UserAuthResponse{
  isAuthenticated: boolean
}

export const userApi = zonoApi.injectEndpoints({
  endpoints: (build) => ({
    sendOtp: build.mutation<SendOtpResponse, sendOtpParams>({
      query: (args) => {
        const { mobileNumber } = args;
        return {
          url: 'sendotp',
          body: { mobile: mobileNumber },
          method: 'POST',
        };
      },
      invalidatesTags: ['User'],
    }),
    createUser: build.mutation<UserAuthMutationResponse, verifyOtpParams>({
      query: (args) => {
        const { mobileNumber, otp } = args;
        return {
          url: 'verifyotp',
          body: { mobile: mobileNumber, otp: otp },
          method: 'POST',
        };
      },
      invalidatesTags: ['User'],
    }),
  }),
  overrideExisting: false,
});

export const {
  useSendOtpMutation,
  useCreateUserMutation,
} = userApi;
