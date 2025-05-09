import {
  getEmailOtp,
  getOtp,
  SellerDetails,
  SignUpStepEnum,
  useAppSelector,
  useResendOTPMutation,
  useSendOTPMutation,
  useVerifyOTPMutation,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';

type SendOTPRequest =
  | { authChannel: 'email'; email: string }
  | { authChannel: 'mobile'; mobile: string };

export const useSignUpNow = ({
  checkingExistingUser,
  onUpdateValue,
  sellerDetails,
}: {
  checkingExistingUser: () => void;
  onUpdateValue: (key: string, value: string | boolean) => void;
  sellerDetails: SellerDetails;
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
  const [resendEnabled, setResendEnabled] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(
      remainingSeconds
    ).padStart(2, '0')}`;
  };
  const validateInput = (val: string): boolean => {
    const isValidEmail = (email: string): boolean => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    };

    if (sellerDetails.isEmail) {
      const isValid = isValidEmail(val);
      setInputErrors({
        isError: !isValid,
        errorMsg: isValid ? '' : 'Invalid Email Id',
      });
      return isValid;
    } else {
      const isValid = val?.length === 10;
      setInputErrors({
        isError: !isValid,
        errorMsg: isValid ? '' : 'Invalid Mobile Number',
      });
      return isValid;
    }
  };

  const onGenerateOtp = useCallback(() => {
    const isValid = validateInput(loginVal || '');
    let payload = {};
    if (sellerDetails.isEmail) {
      payload = {
        authChannel: 'email',
        email: loginVal,
        isSelfOnboarding: true,
      };
    } else {
      payload = {
        authChannel: 'mobile',
        mobile: `091${loginVal}`,
        isSelfOnboarding: true,
      };
    }
    if (isValid) {
      sendOtpAPI({ ...payload });
    }
  }, [loginVal, sellerDetails.isEmail]);

  const onVerifyOtp = useCallback(() => {
    if (sellerDetails.isEmail) {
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
  }, [loginVal, otpToLogin]);
  const resendOTPInput = () => {
    !sellerDetails.isEmail
      ? resendOtp({ authChannel: 'mobile', mobile: `091${loginVal}` })
      : resendOtp({ authChannel: 'email', email: loginVal });
    setOtpToLogin('');
    setErrorMessage('');
    setTimer(120);
  };

  useEffect(() => {
    onUpdateValue('isEmail', isNaN(Number(loginVal?.[0])));
  }, [loginVal]);

  useEffect(() => {
    if (step === SignUpStepEnum.OTP) {
      setShowOtpInput(true);
    } else {
      setShowOtpInput(false);
    }
  }, [step]);

  useEffect(() => {
    if (sendOtpAPIResponse.isSuccess) {
      if (sellerDetails.isEmail) {
        if (sendOtpAPIResponse?.data?.email?.resendAttemptsLeft > 0) {
          setShowOtpInput(true);
          setTimer(120);
          setResendEnabled(false);
        } else if (sendOtpAPIResponse?.data?.email?.message) {
          setErrorMessage(sendOtpAPIResponse?.data?.email?.message);
        }
      } else if (!sellerDetails.isEmail) {
        if (sendOtpAPIResponse?.data?.mobile?.resendAttemptsLeft > 0) {
          setShowOtpInput(true);
          setTimer(120);
          setResendEnabled(false);
        } else if (sendOtpAPIResponse?.data?.mobile?.message) {
          setErrorMessage(sendOtpAPIResponse?.data?.mobile?.message);
        }else if (sendOtpAPIResponse?.data?.message){
          setInputErrors({
            isError:true,
            errorMsg:sendOtpAPIResponse?.data?.message
          });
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
      if (!sellerDetails.isEmail) {
        onUpdateValue('phoneNumber', loginVal || '');
      } else {
        onUpdateValue('emailId', loginVal || '');
      }
      checkingExistingUser();
    }
  }, [verifyOtpAPIResponse]);

  useEffect(() => {
    if (sellerDetails.isEmail) {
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
        setResendEnabled(false);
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
        !sellerDetails.isEmail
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
    isEmail: sellerDetails.isEmail,
    onGenerateOtp,
    sendOtpAPIResponse,
    showOtpInput,
    setShowOtpInput,
    onVerifyOtp,
    verifyOtpAPIResponse,
    timer,
    formatTime,
    resendEnabled,
    errorMessage,
    resendOTPInput,
    setErrorMessage,
    inputErrors,
    validateInput,
  };
};
