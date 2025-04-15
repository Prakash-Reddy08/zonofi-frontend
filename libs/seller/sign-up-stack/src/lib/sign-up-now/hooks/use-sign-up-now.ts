import {
  getEmailOtp,
  getOtp,
  useAppSelector,
  useSendOTPMutation,
  useVerifyOTPMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';

export const useSignUpNow = ({
  setIsOtpVerified,
  onUpdateValue,
}: {
  setIsOtpVerified: any;
  onUpdateValue: (key: string, value: string) => void;
}) => {
  const otpFromStore = useAppSelector(getOtp);
  const emailOtpFromStore = useAppSelector(getEmailOtp);

  const [loginVal, setLoginVal] = useState<string>();
  const [otpToLogin, setOtpToLogin] = useState<string>('');
  const [showOtpInput, setShowOtpInput] = useState<boolean>(false);

  const [sendOtpAPI, sendOtpAPIResponse] = useSendOTPMutation();
  const [verifyOtpAPI, verifyOtpAPIResponse] = useVerifyOTPMutation();

  const isEmail = useMemo(() => {
    return isNaN(Number(loginVal?.[0]));
  }, [loginVal]);

  const onGenerateOtp = () => {
    let payload = {};
    if (isEmail) {
      payload = { authChannel: 'email', mobile: loginVal };
    } else {
      payload = { authChannel: 'mobile', mobile: `091${loginVal}` };
    }
    sendOtpAPI({ ...payload });
  };

  const onVerifyOtp = () => {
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
  };

  useEffect(() => {
    if (sendOtpAPIResponse) {
      if (isEmail) {
        if (sendOtpAPIResponse?.data?.email?.sendOtp) {
          setShowOtpInput(true);
        }
      } else {
        if (sendOtpAPIResponse?.data?.mobile?.sendOtp) {
          setShowOtpInput(true);
        }
      }
    }
  }, [sendOtpAPIResponse]);

  useEffect(() => {
    if (verifyOtpAPIResponse?.isSuccess) {
      console.log(verifyOtpAPIResponse?.data);
      onUpdateValue('phoneNumber', loginVal || '');
      setIsOtpVerified(true);
    }
  }, [verifyOtpAPIResponse]);

  useEffect(() => {
    if (isEmail) {
      setOtpToLogin(emailOtpFromStore);
    } else {
      setOtpToLogin(otpFromStore);
    }
  }, [otpFromStore, emailOtpFromStore]);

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
  };
};
