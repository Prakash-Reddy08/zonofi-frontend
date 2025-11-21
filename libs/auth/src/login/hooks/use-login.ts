import { useCallback, useEffect, useState } from 'react';
import { CountryObject } from '@zonofi/i18n';
import { isPhoneNumberValid } from '@zonofi/common/functions/format-phone';
import {
  AuthChannel,
  ResendOTPMutationState,
  ResendOTPRequest,
  ResendOTPResponse,
  SendOTPMutationState,
  SendOTPRequest,
  SendOTPResponse,
  UserData,
  VerifyOTPMutationState,
  VerifyOTPRequest,
} from '../../types/interface';
import { SerializedError } from '@reduxjs/toolkit';
import { FetchBaseQueryError } from '@reduxjs/toolkit/dist/query';

interface LoginDetails {
  emailId: string;
  isEmail: boolean;
  phoneNumber: string;
}

export const useLogin = ({
  emailOtp,
  mobileOtp,
  onVerifyOtpSuccess,
  resendOTPApiRes,
  resendOTPApiReq,
  sendOTPAPI,
  sendOTPAPIResponse,
  verifyOTPApiRes,
  verifyOTPApiReq,
}: {
  emailOtp: string;
  mobileOtp: string;
  onVerifyOtpSuccess?: (data: UserData) => void;
  resendOTPApiRes: ResendOTPMutationState;
  resendOTPApiReq: (
    arg: ResendOTPRequest
  ) => Promise<
    | { data: ResendOTPResponse }
    | { error: SerializedError | FetchBaseQueryError }
  >;
  sendOTPAPI: (
    arg: SendOTPRequest
  ) => Promise<
    { data: SendOTPResponse } | { error: SerializedError | FetchBaseQueryError }
  >;
  sendOTPAPIResponse: SendOTPMutationState;
  verifyOTPApiRes: VerifyOTPMutationState;
  verifyOTPApiReq: (
    arg: VerifyOTPRequest
  ) => Promise<
    { data: UserData } | { error: SerializedError | FetchBaseQueryError }
  >;
}) => {
  const [loginDetails, setLoginDetails] = useState<LoginDetails>({
    phoneNumber: '',
    emailId: '',
    isEmail: false,
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loginVal, setLoginVal] = useState<string>();
  const [otpToLogin, setOtpToLogin] = useState<string>('');
  const [showOtpInput, setShowOtpInput] = useState<boolean>(false);
  const [inputErrors, setInputErrors] = useState<{
    isError: boolean;
    errorMsg: string;
  }>({
    isError: false,
    errorMsg: '',
  });
  const [selectedCountry, setSelectedCountry] = useState<CountryObject>({
    name: 'India',
    flag: '🇮🇳',
    code: 'IN',
    dial_code: '+91',
    currency_code: 'INR',
    time_zones: ['Asia/Kolkata'],
  });
  const [countryDrawerOpen, setCountryDrawerOpen] = useState<boolean>(false);

  const [timer, setTimer] = useState<number>(120);
  const [resendEnabled, setResendEnabled] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(
      remainingSeconds
    ).padStart(2, '0')}`;
  };

  const onUpdateValue = (key: string, value: string | boolean) => {
    setLoginDetails((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleInputChange = (e: { target: { value: string } }) => {
    const inputValue = e.target.value;

    // Only allow email on login screen
    if (loginDetails.isEmail) {
      setLoginVal(inputValue);
    } else {
      // For non-login screens, only allow numeric input
      if (inputValue.length > 0 && !/^\d+$/.test(inputValue)) {
        setInputErrors({
          isError: true,
          errorMsg: 'Only numbers allowed',
        });
        return;
      }

      const value = inputValue.replace(/\D/g, '');
      setLoginVal(value);

      // Clear or validate error message
      if (value.length === 0) {
        setInputErrors({ isError: false, errorMsg: '' });
      } else if (inputErrors?.isError) {
        validateInput(value);
      }
    }
  };

  const validateInput = (val: string): boolean => {
    const isValidEmail = (email: string): boolean => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    };

    // Only allow email validation on login screen
    if (loginDetails.isEmail) {
      const isValid = isValidEmail(val);
      setInputErrors({
        isError: !isValid,
        errorMsg: isValid ? '' : 'Invalid Email Id',
      });
      return isValid;
    } else {
      // For non-login screens, only allow mobile numbers
      const isNumeric = /^\d+$/.test(val);
      const isValid =
        isNumeric && isPhoneNumberValid(val, selectedCountry?.code);

      setInputErrors({
        isError: !isValid,
        errorMsg: !isNumeric
          ? 'Only numbers allowed'
          : !isValid
            ? 'Invalid Mobile Number'
            : '',
      });
      return isValid;
    }
  };

  const onGenerateOtp = useCallback(() => {
    const isValid = validateInput(loginVal || '');
    let payload = {};

    // Only allow email on login screen
    if (loginDetails.isEmail) {
      payload = {
        authChannel: 'email' as AuthChannel,
        email: loginVal,
        doCreateUser: false,
      };
    } else {
      // For non-login screens, always use mobile
      payload = {
        authChannel: 'mobile' as AuthChannel,
        mobile: `${selectedCountry?.dial_code}${loginVal}`,
        doCreateUser: false,
      };
    }
    if (isValid) {
      sendOTPAPI({ ...payload });
    }
  }, [loginVal, loginDetails.isEmail, selectedCountry]);

  const onVerifyOtp = useCallback(() => {
    // Only allow email on login screen
    if (loginDetails.isEmail) {
      setIsLoading(true);
      verifyOTPApiReq({
        authChannel: 'email' as AuthChannel,
        email: loginVal,
        otp: otpToLogin,
        mfaStatus: false,
      });
    } else {
      setIsLoading(true);
      // For non-login screens, always use mobile
      verifyOTPApiReq({
        authChannel: 'mobile' as AuthChannel,
        mobile: `${selectedCountry?.dial_code}${loginVal}`,
        otp: otpToLogin,
        mfaStatus: false,
      });
    }
  }, [loginVal, otpToLogin, loginDetails.isEmail]);

  const resendOTPInput = () => {
    // Only allow email on login screen
    if (loginDetails.isEmail) {
      resendOTPApiReq({ authChannel: 'email' as AuthChannel, email: loginVal });
    } else {
      // For non-login screens, always use mobile
      resendOTPApiReq({
        authChannel: 'mobile' as AuthChannel,
        mobile: `${selectedCountry?.dial_code}${loginVal}`,
      });
    }
    setOtpToLogin('');
    setErrorMessage('');
    setTimer(120);
  };

  const openCountriesDrawer = () => {
    setCountryDrawerOpen(true);
  };

  const closeCountriesDrawer = () => {
    setCountryDrawerOpen(false);
  };

  useEffect(() => {
    onUpdateValue('isEmail', isNaN(Number(loginVal?.[0])));
  }, [loginVal]);

  useEffect(() => {
    if (sendOTPAPIResponse.isSuccess && sendOTPAPIResponse?.data) {
      if (loginDetails.isEmail) {
        if (sendOTPAPIResponse?.data?.email?.resendAttemptsLeft > 0) {
          setShowOtpInput(true);
          setTimer(120);
          setResendEnabled(false);
        } else if (sendOTPAPIResponse?.data?.email?.message) {
          setErrorMessage(sendOTPAPIResponse?.data?.email?.message);
        } else if (sendOTPAPIResponse?.data?.message) {
          setErrorMessage(sendOTPAPIResponse?.data?.message);
        }
      } else if (!loginDetails.isEmail) {
        if (sendOTPAPIResponse?.data?.mobile?.resendAttemptsLeft > 0) {
          setShowOtpInput(true);
          setTimer(120);
          setResendEnabled(false);
        } else if (sendOTPAPIResponse?.data?.mobile?.message) {
          setErrorMessage(sendOTPAPIResponse?.data?.mobile?.message);
        } else if (sendOTPAPIResponse?.data?.message) {
          setInputErrors({
            isError: true,
            errorMsg: sendOTPAPIResponse?.data?.message,
          });
        }
      }
    } else if (sendOTPAPIResponse?.isError && sendOTPAPIResponse?.error) {
      setInputErrors({
        isError: true,
        errorMsg: (sendOTPAPIResponse?.error as any)?.data?.message || '',
      });
    }
  }, [sendOTPAPIResponse]);

  useEffect(() => {
    if (verifyOTPApiRes?.isSuccess && verifyOTPApiRes?.data) {
      if (
        verifyOTPApiRes?.data?.attemptsLeft === 0 ||
        verifyOTPApiRes?.data?.alertMessage ||
        verifyOTPApiRes.data?.message
      ) {
        setErrorMessage(
          verifyOTPApiRes?.data?.alertMessage ||
            verifyOTPApiRes.data?.message ||
            ''
        );
      } else {
        onVerifyOtpSuccess && onVerifyOtpSuccess(verifyOTPApiRes?.data);
      }
      setIsLoading(false);
    }
  }, [verifyOTPApiRes]);

  useEffect(() => {
    // Only allow email on login screen
    if (loginDetails.isEmail) {
      setOtpToLogin(emailOtp);
    } else {
      // For non-login screens, always use mobile
      setOtpToLogin(mobileOtp);
    }
  }, [mobileOtp, emailOtp]);

  useEffect(() => {
    if (showOtpInput) {
      setErrorMessage('');
    }
  }, [showOtpInput]);

  useEffect(() => {
    if (!showOtpInput) {
      return () => {};
    }
    let interval: NodeJS.Timeout | null = null;
    if (timer > 0 && !resendEnabled) {
      //@ts-ignore
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setResendEnabled(true);
      setOtpToLogin('');
      if (interval) {
        clearInterval(interval);
      }
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [timer, resendEnabled, showOtpInput]);

  useEffect(() => {
    if (resendOTPApiRes.isSuccess && resendOTPApiRes.data) {
      if (resendOTPApiRes?.data?.sendOtp) {
        setOtpToLogin(resendOTPApiRes?.data?.otp?.toString());
        setResendEnabled(false);
      } else {
        const resendAttemptsLeft = resendOTPApiRes?.data?.resendAttemptsLeft;
        const message = resendOTPApiRes?.data?.message;
        const timeLeft = resendOTPApiRes?.data?.timeLeft;
        if (message) {
          if (resendAttemptsLeft === 0 && timeLeft) {
            setErrorMessage(message);
            setOtpToLogin('');
            setResendEnabled(false);
            setTimer(timeLeft);
            // setTimeLeft({ time: timeLeft, uom: uom });
          }
        }
      }
    } else if (resendOTPApiRes.isError) {
      //@ts-ignore
      if (resendOTPApiRes?.error?.status === 404) {
        // Only allow email on login screen
        if (loginDetails.isEmail) {
          sendOTPAPI({ authChannel: 'email' as AuthChannel, email: loginVal });
        } else {
          // For non-login screens, always use mobile
          sendOTPAPI({
            authChannel: 'mobile' as AuthChannel,
            mobile: `${selectedCountry?.dial_code}${loginVal}`,
          });
        }
      } else {
        //@ts-ignore
        setErrorMessage(resendOTPApiRes?.error?.data?.message);
      }
    }
    // handleOTPResponse(resendOTPApiRes);
  }, [resendOTPApiRes]);

  useEffect(() => {
    if (loginDetails.phoneNumber || loginDetails.emailId) {
      setShowOtpInput(true);
    }
  }, [loginDetails.isEmail, loginDetails.phoneNumber, loginDetails.emailId]);

  useEffect(() => {
    if (loginDetails.phoneNumber) {
      setShowOtpInput(true);
      setLoginVal(loginDetails.phoneNumber.replace('091', ''));
      onUpdateValue?.('isEmail', false);
    } else if (loginDetails?.emailId) {
      // Only allow email on login screen
      setShowOtpInput(true);
      setLoginVal(loginDetails.emailId);
      onUpdateValue?.('isEmail', true);
    }
  }, [loginDetails?.emailId, loginDetails.phoneNumber]);

  return {
    loginVal,
    setLoginVal,
    otpToLogin,
    setOtpToLogin,
    isEmail: loginDetails.isEmail,
    onGenerateOtp,
    sendOTPAPIResponse,
    showOtpInput,
    setShowOtpInput,
    onVerifyOtp,
    verifyOTPApiRes,
    timer,
    formatTime,
    resendEnabled,
    errorMessage,
    resendOTPInput,
    setErrorMessage,
    inputErrors,
    validateInput,
    setInputErrors,
    handleInputChange,
    isLoading,
    selectedCountry,
    setSelectedCountry,
    countryDrawerOpen,
    closeCountriesDrawer,
    openCountriesDrawer,
  };
};
