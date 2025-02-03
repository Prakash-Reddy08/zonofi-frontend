import { ERROR_MESSAGES } from '@zonofi/common';
import {
  useSendOTPMutation,
  SendOTPRequest,
  OTPResponse,
  AuthChannel,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { useEffect, useState } from 'react';

interface AuthErrorState {
  errorMessage: string;
  disabled: boolean;
  locked: {
    timeLeft: number;
    uom: string;
  };
  resendCode: boolean;
}

const errorInitialState: AuthErrorState = {
  errorMessage: '',
  disabled: false,
  locked: { timeLeft: 0, uom: 'minutes' },
  resendCode: false,
};

interface LoginHookProps {
  isInternetConnected: boolean;
}

interface SubmitFunctionProps {
  authChannel: AuthChannel;
  mobile?: string;
  email?: string;
}

const handleOtpResponse = (
  response: OTPResponse,
  onNavigate: () => void
): AuthErrorState => {
  if (response?.sendOtp) {
    onNavigate();
  } else {
    const { timeLeft = 0, uom = 'minutes', message = '' } = response;
    return {
      locked: {
        timeLeft,
        uom,
      },
      errorMessage: message,
      disabled: true,
      resendCode: false,
    };
  }
  return errorInitialState;
};

export const useLogin = ({ isInternetConnected }: LoginHookProps) => {
  const [post, response] = useSendOTPMutation();
  const [error, setError] = useState<AuthErrorState>(errorInitialState);

  const onSubmit = ({ authChannel, email, mobile }: SubmitFunctionProps) => {
    const payload: SendOTPRequest = { authChannel };
    if (authChannel === 'email') payload.email = email;
    if (authChannel === 'mobile') payload.mobile = mobile;
    post(payload);
  };

  const onNavigate = () => {
    //
  };

  useEffect(() => {
    if (!isInternetConnected) {
      setError((prev) => ({
        ...prev,
        errorMessage: ERROR_MESSAGES.CONNECTION_ERROR_OTP_FAILED,
        disabled: true,
      }));
    } else if (response.isSuccess && response.data) {
      const { mfaStatus, email, mobile, channel } = response.data;
      if (!mfaStatus) {
        if (!isEmpty(mobile)) {
          setError(handleOtpResponse(mobile, onNavigate));
        } else if (!isEmpty(email)) {
          setError(handleOtpResponse(email, onNavigate));
        }
      } else {
        const { isEmailAvailable, isPhoneAvailable } = channel || {};
        if (isEmailAvailable) setError(handleOtpResponse(email, onNavigate));
        if (isPhoneAvailable) setError(handleOtpResponse(mobile, onNavigate));
      }
    } else if (response.isError && response.error) {
      setError((prev) => ({
        ...prev,
        // @ts-ignore
        errorMessage: response.error?.data?.message || response.error?.error,
        disabled: true,
      }));
    }
  }, [isInternetConnected, response]);

  return { onSubmit, error };
};
