import { Api } from '../api/root-api';
import {
  SendOTPRequest,
  SendOTPResponse,
  VerifyOTPRequest,
  User,
  ResendOTPRequest,
  ResendOTPResponse,
} from './model';

export const userApi = Api.injectEndpoints({
  endpoints: (build) => ({
    sendOTP: build.mutation<SendOTPResponse, SendOTPRequest>({
      query: (sendOTPRequest) => {
        return {
          url: 'sendotp',
          body: sendOTPRequest,
          method: 'POST',
        };
      },
    }),
    resendOTP: build.mutation<ResendOTPResponse, ResendOTPRequest>({
      query: (resendOTPRequest) => {
        return {
          url: 'resend-otp',
          body: resendOTPRequest,
          method: 'POST',
        };
      },
    }),
    verifyOTP: build.mutation<User, VerifyOTPRequest>({
      query: (verifyOTPRequest) => {
        return {
          url: 'verifyotp',
          body: verifyOTPRequest,
          method: 'POST',
        };
      },
      invalidatesTags: ['User'],
    }),
  }),
});
