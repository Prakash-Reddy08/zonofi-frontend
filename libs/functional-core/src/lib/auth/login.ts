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

export type LoginChannel = 'email' | 'mobile';
interface LoginHookProps {
  isInternetConnected: boolean;
  onNavigate: (mfaStatus: boolean, notAvailableChannel?: LoginChannel) => void;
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

export const useLogin = ({
  isInternetConnected,
  onNavigate,
}: LoginHookProps) => {
  const [post, response] = useSendOTPMutation();
  const [error, setError] = useState<AuthErrorState>(errorInitialState);

  const onSubmit = ({ authChannel, email, mobile }: SubmitFunctionProps) => {
    const payload: SendOTPRequest = { authChannel };
    if (authChannel === 'email') payload.email = email;
    if (authChannel === 'mobile') payload.mobile = mobile;
    post(payload);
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
      const notAvailableChannel: LoginChannel | undefined = isEmpty(email)
        ? 'email'
        : isEmpty(mobile)
        ? 'mobile'
        : undefined;

      const navigate = () => onNavigate(mfaStatus, notAvailableChannel);
      if (!mfaStatus) {
        if (!isEmpty(mobile)) {
          setError(handleOtpResponse(mobile, navigate));
        } else if (!isEmpty(email)) {
          setError(handleOtpResponse(email, navigate));
        }
      } else {
        const { isEmailAvailable, isPhoneAvailable } = channel || {};
        if (isEmailAvailable) setError(handleOtpResponse(email, navigate));
        if (isPhoneAvailable) setError(handleOtpResponse(mobile, navigate));
      }
    } else if (response.isError && response.error) {
      const errorResponse = response.error as any;
      setError((prev) => ({
        ...prev,
        errorMessage: errorResponse?.data?.message || errorResponse?.error,
        disabled: true,
      }));
    } else {
      setError(errorInitialState);
    }
  }, [isInternetConnected, response]);

  const onClearError = () => setError(errorInitialState);

  return { onSubmit, error, onClearError, isLoading: response.isLoading };
};
