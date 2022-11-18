import { Api } from '../api';
import {
  SendOTPRequest,
  SendOTPResponse,
  VerifyOTPRequest,
  User,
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

    verifyOTP: build.mutation<User, VerifyOTPRequest>({
      query: (VerifyOTPRequest) => {
        return {
          url: 'verifyotp',
          body: VerifyOTPRequest,
          method: 'POST',
        };
      },
    }),
  }),
  overrideExisting: true,
});

export const { useSendOTPMutation, useVerifyOTPMutation } = userApi;
