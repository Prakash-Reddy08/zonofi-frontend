import { useSendOTPMutation } from '@zonofi/seller-rtk-store';
import { SellerDetails } from '@zonofi/zo-types';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSwipeable } from 'react-swipeable';

interface useSplashScreenPhoneProps {
  goBack: () => void;
  goToNextScreen: () => void;
  onUpdateValue?: (key: string, value: string | boolean) => void;
  screenNumber: number;
  sellerDetails?: SellerDetails;
}

export const useSplashScreenPhone = ({
  goBack,
  goToNextScreen,
  onUpdateValue,
  screenNumber,
  sellerDetails,
}: useSplashScreenPhoneProps) => {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [inputErrors, setInputErrors] = useState<{
    isError: boolean;
    errorMsg: string;
  }>({
    isError: false,
    errorMsg: '',
  });
  const [loginVal, setLoginVal] = useState<string>('');
  const [sendOtpReq, sendOtpRes] = useSendOTPMutation();

  const imageHandlers = useSwipeable({
    onSwipedLeft: () => goToNextScreen(),
    onSwipedRight: () => goBack(),
    preventScrollOnSwipe: true,
    trackMouse: true,
  });

  const textHandlers = useSwipeable({
    onSwipedLeft: () => goToNextScreen(),
    onSwipedRight: () => goBack(),
    preventScrollOnSwipe: true,
    trackMouse: true,
  });

  const validateInput = useCallback(
    (val: string): boolean => {
      const isValidEmail = (email: string): boolean => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
      };

      if (sellerDetails?.isEmail) {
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
    },
    [sellerDetails?.isEmail, setInputErrors]
  );

  const navigateToLogin = () => {
    if (onUpdateValue) {
      onUpdateValue('phoneNumber', '');
      onUpdateValue('emailId', '');
      onUpdateValue('isEmail', false);
    }
    navigate('/login');
  };

  const onChange = (e: { target: { value: string } }) => {
    let value;
    if (!sellerDetails?.isEmail) {
      value = e.target.value.replace(/\D/g, '');
      onUpdateValue?.('phoneNumber', `091${value}`);
    } else {
      value = e.target.value;
      onUpdateValue?.('emailId', value);
    }
    if (value.length === 0) {
      setInputErrors({ isError: false, errorMsg: '' });
    } else if (inputErrors?.isError) {
      validateInput(value);
    }
    setLoginVal(value);
  };

  const onGenerateOtp = useCallback(() => {
    const isValid = validateInput(loginVal || '');
    let payload = {};
    if (sellerDetails?.isEmail) {
      payload = {
        authChannel: 'email',
        email: loginVal,
        isSelfOnboarding: true,
      };
      onUpdateValue?.('emailId', loginVal);
    } else {
      payload = {
        authChannel: 'mobile',
        mobile: `091${loginVal}`,
        isSelfOnboarding: true,
      };
      onUpdateValue?.('phoneNumber', `091${loginVal}`);
    }
    if (isValid) {
      sendOtpReq({ ...payload });
    }
  }, [sellerDetails?.isEmail, loginVal]);

  useEffect(() => {
    if (sendOtpRes.isSuccess) {
      if (sellerDetails?.isEmail) {
        if (sendOtpRes?.data?.email?.resendAttemptsLeft > 0) {
          navigate('/verifyOtp');
        } else if (sendOtpRes?.data?.email?.message) {
          setErrorMessage(sendOtpRes?.data?.email?.message);
        } else if (sendOtpRes?.data?.message) {
          setInputErrors({
            isError: true,
            errorMsg: sendOtpRes?.data?.message,
          });
        }
      } else if (!sellerDetails?.isEmail) {
        if (sendOtpRes?.data?.mobile?.resendAttemptsLeft > 0) {
          navigate('/verifyOtp');
        } else if (sendOtpRes?.data?.mobile?.message) {
          setErrorMessage(sendOtpRes?.data?.mobile?.message);
        } else if (sendOtpRes?.data?.message) {
          setInputErrors({
            isError: true,
            errorMsg: sendOtpRes?.data?.message,
          });
        }
      }
    }
  }, [sellerDetails?.isEmail, sendOtpRes]);

  useEffect(() => {
    const isEmail = isNaN(Number(loginVal?.[0]));
    if (isEmail) {
      onUpdateValue && onUpdateValue('phoneNumber', '');
    } else {
      onUpdateValue && onUpdateValue('emailId', '');
    }
    onUpdateValue && onUpdateValue('isEmail', isEmail);
  }, [loginVal]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'Enter':
          onGenerateOtp();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [screenNumber, goBack, goToNextScreen, onGenerateOtp]);

  return {
    inputErrors,
    imageHandlers,
    isSendingOtp: sendOtpRes?.isLoading,
    loginVal,
    navigateToLogin,
    onChange,
    onGenerateOtp,
    textHandlers,
  };
};
