import { sellerApi } from '../api';
import {
  SendOTPRequest,
  SendOTPResponse,
  VerifyOTPRequest,
  VerifyOTPResponse
} from './model';

export const userApi = sellerApi.injectEndpoints({
  endpoints: (build) => ({
    sendOTP: build.mutation<SendOTPResponse, SendOTPRequest>({
      query: (SendOTPRequest) => {
        return {
          url: 'sendotp',
          body: SendOTPRequest,
          method: 'POST'
        };
      }
    }),

    verifyOTP: build.mutation<VerifyOTPResponse, VerifyOTPRequest>({
      query: (VerifyOTPRequest) => {
        return {
          url: 'verifyotp',
          body: VerifyOTPRequest,
          method: 'POST'
        };
      }
    })
  }),
  overrideExisting: true
});

export const { useSendOTPMutation, useVerifyOTPMutation } = userApi;
