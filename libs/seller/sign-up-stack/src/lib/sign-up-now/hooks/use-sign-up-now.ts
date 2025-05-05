import {
  getEmailOtp,
  getOtp,
  SignUpStepEnum,
  useAppSelector,
  useResendOTPMutation,
  useSendOTPMutation,
  useVerifyOTPMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

export const useSignUpNow = ({
  checkingExistingUser,
  onUpdateValue,
}: {
  checkingExistingUser: () => void;
  onUpdateValue: (key: string, value: string | boolean) => void;
}) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const step = searchParams.get('step');
  const otpFromStore = useAppSelector(getOtp);
  const emailOtpFromStore = useAppSelector(getEmailOtp);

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

  const [sendOtpAPI, sendOtpAPIResponse] = useSendOTPMutation();
  const [verifyOtpAPI, verifyOtpAPIResponse] = useVerifyOTPMutation();
  const [resendOtp, resendOTPResponse] = useResendOTPMutation();

  const [timer, setTimer] = useState<number>(120);
  const [showResendOtpButton, setShowResendOtpButton] =
    useState<boolean>(false);
  const [resendEnabled, setResendEnabled] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const isEmail = useMemo(() => {
    return isNaN(Number(loginVal?.[0]));
  }, [loginVal]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(
      remainingSeconds
    ).padStart(2, '0')}`;
  };
  const validateInput = (val: string) => {
    const isValidEmail = (email: string): boolean => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    };

    if (isEmail) {
      if (isValidEmail(val || '')) {
        setInputErrors({
          isError: false,
          errorMsg: '',
        });
      } else {
        setInputErrors({
          isError: true,
          errorMsg: 'Invalid Email Id',
        });
      }
    } else {
      if (val?.length === 10) {
        setInputErrors({
          isError: false,
          errorMsg: '',
        });
      } else {
        setInputErrors({
          isError: true,
          errorMsg: 'Invalid Mobile Number',
        });
      }
    }
  };

  const onGenerateOtp = useCallback(() => {
    let payload = {};
    if (isEmail) {
      payload = { authChannel: 'email', email: loginVal };
    } else {
      payload = { authChannel: 'mobile', mobile: `091${loginVal}` };
    }
    if (!inputErrors.isError) {
      navigate(`/signup?step=${SignUpStepEnum.OTP}`, {
        replace: false,
      });
      sendOtpAPI({ ...payload });
    }
  }, [isEmail, loginVal]);

  const onVerifyOtp = useCallback(() => {
    if (isEmail) {
      verifyOtpAPI({
        authChannel: 'email',
        email: loginVal,
        otp: otpToLogin,
        mfaStatus: false,
      });
    } else {
      verifyOtpAPI({
        authChannel: 'mobile',
        mobile: `091${loginVal}`,
        otp: otpToLogin,
        mfaStatus: false,
      });
    }
  }, [isEmail, loginVal, otpToLogin]);
  const resendOTPInput = () => {
    !isEmail
      ? resendOtp({ authChannel: 'mobile', mobile: `091${loginVal}` })
      : resendOtp({ authChannel: 'email', email: loginVal });
    setOtpToLogin('');
    setErrorMessage('');
  };

  useEffect(() => {
    if (step === SignUpStepEnum.OTP) {
      setShowOtpInput(true);
    } else {
      setShowOtpInput(false);
    }
  }, [step]);
  useEffect(() => {
    onUpdateValue('isEmail', isEmail);
  }, [isEmail]);

  useEffect(() => {
    if (sendOtpAPIResponse.isSuccess) {
      if (isEmail) {
        if (sendOtpAPIResponse?.data?.email?.resendAttemptsLeft > 0) {
          setShowOtpInput(true);
          setTimer(120);
          setShowResendOtpButton(true);
          setResendEnabled(false);
        } else if (sendOtpAPIResponse?.data?.email?.message) {
          setErrorMessage(sendOtpAPIResponse?.data?.email?.message);
        }
      } else if (!isEmail) {
        if (sendOtpAPIResponse?.data?.mobile?.resendAttemptsLeft > 0) {
          setShowOtpInput(true);
          setTimer(120);
          setShowResendOtpButton(true);
          setResendEnabled(false);
        } else if (sendOtpAPIResponse?.data?.mobile?.message) {
          setErrorMessage(sendOtpAPIResponse?.data?.mobile?.message);
        }
      } else {
        navigate(`/signup?step=${SignUpStepEnum.OTP}`, {
          replace: false,
        });
      }
    }
  }, [sendOtpAPIResponse]);

  useEffect(() => {
    if (verifyOtpAPIResponse?.isSuccess) {
      if (verifyOtpAPIResponse?.data?.alertMessage) {
        setErrorMessage(verifyOtpAPIResponse?.data?.alertMessage || '');
      }
      console.log(verifyOtpAPIResponse?.data);
      if (!isEmail) {
        onUpdateValue('phoneNumber', loginVal || '');
      } else {
        onUpdateValue('emailId', loginVal || '');
      }
      checkingExistingUser();
    }
  }, [verifyOtpAPIResponse]);

  useEffect(() => {
    if (isEmail) {
      setOtpToLogin(emailOtpFromStore);
    } else {
      setOtpToLogin(otpFromStore);
    }
  }, [otpFromStore, emailOtpFromStore]);
  useEffect(() => {
    if (showOtpInput) {
      setErrorMessage('');
    }
  }, [showOtpInput]);
  useEffect(() => {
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
  }, [timer, resendEnabled]);
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        if (showOtpInput) {
          onVerifyOtp();
        } else {
          onGenerateOtp();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onGenerateOtp, onVerifyOtp, showOtpInput]);

  useEffect(() => {
    if (resendOTPResponse.isSuccess && resendOTPResponse.data) {
      if (resendOTPResponse?.data?.sendOtp) {
        setOtpToLogin(resendOTPResponse?.data?.otp?.toString());
      } else {
        const resendAttemptsLeft = resendOTPResponse?.data?.resendAttemptsLeft;
        const message = resendOTPResponse?.data?.message;
        const timeLeft = resendOTPResponse?.data?.timeLeft;
        const uom = resendOTPResponse?.data?.uom;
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
    } else if (resendOTPResponse.isError) {
      console.log('resendOTPResponse: ', resendOTPResponse);
      //@ts-ignore
      if (resendOTPResponse?.error?.status === 404) {
        !isEmail
          ? sendOtpAPI({ authChannel: 'mobile', mobile: `091${loginVal}` })
          : sendOtpAPI({ authChannel: 'email', email: loginVal });
      } else {
        //@ts-ignore
        setErrorMessage(resendOTPResponse?.error?.data?.message);
      }
    }
    // handleOTPResponse(resendOTPResponse);
  }, [resendOTPResponse]);
  return {
    loginVal,
    setLoginVal,
    otpToLogin,
    setOtpToLogin,
    isEmail,
    onGenerateOtp,
    sendOtpAPIResponse,
    showOtpInput,
    setShowOtpInput,
    onVerifyOtp,
    verifyOtpAPIResponse,
    timer,
    formatTime,
    showResendOtpButton,
    resendEnabled,
    errorMessage,
    resendOTPInput,
    setErrorMessage,
    inputErrors,
    validateInput,
  };
};
