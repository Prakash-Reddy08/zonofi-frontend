import { zonoApi } from "../api";

interface sendOtpParams {
    mobileNumber: string,
}

interface verifyOtpParams {
    mobileNumber: string,
    otp: string
}

export const userApi = zonoApi.injectEndpoints({
    endpoints: (build) => ({
      sendOtp: build.query<any,sendOtpParams>({
        query: (args) => {
            const {mobileNumber} = args
            return {
                url: 'sendotp',
                body: {mobile: mobileNumber},
                method: 'POST'
            }
        },
      }),
      verifyOtp: build.query<any,verifyOtpParams>({
        query: (args) => {
            const {mobileNumber,otp} = args
            return {
                url: 'verifyotp',
                body: {mobile: mobileNumber,otp:otp},
                method: 'POST'
            }
        },
      }),
    }),
    overrideExisting: false,
  })


export const {useLazySendOtpQuery,useLazyVerifyOtpQuery} = userApi