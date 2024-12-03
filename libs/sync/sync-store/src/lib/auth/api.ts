import { Api } from '../api/root-api';
import {
  SendOTPRequest,
  SendOTPResponse,
  VerifyOTPRequest,
  User,
  UserTokens,
  ResendOTPRequest,
  ResendOTPResponse,
} from './model';

export const userApi = Api.injectEndpoints({
  endpoints: (build) => ({
    sendOTP: build.mutation<SendOTPResponse, SendOTPRequest>({
      query: (SendOTPRequest) => {
        return {
          url: 'sendotp',
          body: SendOTPRequest,
          method: 'POST',
        };
      },
    }),
    resendOTP: build.mutation<ResendOTPResponse, ResendOTPRequest>({
      query: (ResendOTPRequest) => {
        return {
          url: 'resend-otp',
          body: ResendOTPRequest,
          method: 'POST',
        };
      },
    }),
    verifyOTP: build.mutation<User, VerifyOTPRequest>({
      query: (args) => {
        return {
          url: 'verifyotp',
          body: args,
          method: 'POST',
        };
      },
    }),
    regenerateToken: build.mutation<
      UserTokens,
      { refreshToken: string; token: string }
    >({
      query(arg) {
        return {
          url: 'regenerate/token',
          body: arg,
          method: 'POST',
        };
      },
    }),
    logout: build.mutation<any, void>({
      query() {
        return { url: 'logout', method: 'PUT' };
      },
    }),
  }),
  overrideExisting: true,
});

export const {
  useSendOTPMutation,
  useResendOTPMutation,
  useVerifyOTPMutation,
  useRegenerateTokenMutation,
  useLogoutMutation,
} = userApi;
