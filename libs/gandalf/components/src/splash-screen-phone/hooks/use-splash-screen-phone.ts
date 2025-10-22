import { useSendOTPMutation } from '@zonofi/seller-rtk-store';
import { SellerDetails } from '@zonofi/zo-types';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSwipeable } from 'react-swipeable';
import type { AuthChannel } from '@zonofi/seller-rtk-store';
import { CountryObject } from '@zonofi/i18n';
import { isPhoneNumberValid } from '@zonofi/common';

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
  const mobileInputRef = useRef<HTMLDivElement | null>(null);
  const [inputErrors, setInputErrors] = useState<{
    isError: boolean;
    errorMsg: string;
  }>({
    isError: false,
    errorMsg: '',
  });
  const [loginVal, setLoginVal] = useState<string>('');
  const [selectedCountry, setSelectedCountry] = useState<CountryObject>(null);
  const [countryDrawerOpen, setCountryDrawerOpen] = useState<boolean>(false);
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
      // Ensure input is numeric and exactly 10 digits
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
    },
    [selectedCountry, setInputErrors]
  );

  const navigateToLogin = () => {
    if (onUpdateValue) {
      onUpdateValue('phoneNumber', '');
    }
    navigate('/login');
  };

  const onChange = (e: { target: { value: string } }) => {
    // Only allow numeric input - completely reject non-numeric values
    const inputValue = e.target.value;

    // If input contains any non-numeric characters, show error and don't update
    if (inputValue.length > 0 && !/^\d+$/.test(inputValue)) {
      setInputErrors({
        isError: true,
        errorMsg: 'Only numbers allowed',
      });
      return;
    }

    // Only allow numeric input
    const value = inputValue.replace(/\D/g, '');

    // Update parent component
    onUpdateValue?.('phoneNumber', `${value}`);

    // Clear or validate error message
    if (value.length === 0) {
      setInputErrors({ isError: false, errorMsg: '' });
    }

    setLoginVal(value);
  };

  const onGenerateOtp = useCallback(() => {
    const isValid = validateInput(loginVal || '');

    const payload = {
      authChannel: 'mobile' as AuthChannel,
      mobile: `${selectedCountry?.dial_code}${loginVal}`,
      doCreateUser: true,
    };

    onUpdateValue?.('phoneNumber', `${loginVal}`);

    if (isValid) {
      sendOtpReq({ ...payload });
    }
  }, [loginVal, validateInput, onUpdateValue, sendOtpReq]);

  const countryObjectToLocal = (country: CountryObject) => {
    const countryString = JSON.stringify(country);
    localStorage.setItem('selectedCountry', countryString);
  };

  const openCountriesDrawer = () => {
    setCountryDrawerOpen(true);
  };

  const closeCountriesDrawer = () => {
    setCountryDrawerOpen(false);
  };

  useEffect(() => {
    if (sendOtpRes.isSuccess) {
      if (sendOtpRes?.data?.mobile?.resendAttemptsLeft > 0) {
        navigate('/verifyOtp');
      } else if (sendOtpRes?.data?.mobile?.message) {
        setInputErrors({
          isError: true,
          errorMsg: sendOtpRes?.data?.mobile?.message,
        });
      } else if (sendOtpRes?.data?.message) {
        setInputErrors({
          isError: true,
          errorMsg: sendOtpRes?.data?.message,
        });
      }
    }
  }, [sendOtpRes, navigate]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Allow navigation keys, backspace, delete, etc.
    if (
      e.key === 'Backspace' ||
      e.key === 'Delete' ||
      e.key === 'Tab' ||
      e.key === 'Enter' ||
      e.key === 'ArrowLeft' ||
      e.key === 'ArrowRight' ||
      e.key === 'ArrowUp' ||
      e.key === 'ArrowDown'
    ) {
      return;
    }

    // Only allow numeric input
    if (!/^\d$/.test(e.key)) {
      e.preventDefault();
      setInputErrors({
        isError: true,
        errorMsg: 'Only numbers allowed',
      });
    }
  };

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

  useEffect(() => {
    const country = localStorage.getItem('selectedCountry');
    if (country) {
      const countryObject = JSON.parse(country);
      setSelectedCountry(countryObject);
    } else {
      setSelectedCountry({
        name: 'India',
        flag: '🇮🇳',
        code: 'IN',
        dial_code: '+91',
        currency_code: 'INR',
        time_zones: ['Asia/Kolkata'],
      });
    }
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const anchorEl = mobileInputRef.current;
      const drawerEl = document.querySelector('.countries-list');

      if (
        countryDrawerOpen &&
        anchorEl &&
        !anchorEl.contains(event.target as Node) &&
        drawerEl &&
        !drawerEl.contains(event.target as Node)
      ) {
        closeCountriesDrawer();
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [countryDrawerOpen]);

  return {
    closeCountriesDrawer,
    countryDrawerOpen,
    countryObjectToLocal,
    inputErrors,
    imageHandlers,
    isSendingOtp: sendOtpRes?.isLoading,
    loginVal,
    mobileInputRef,
    navigateToLogin,
    onChange,
    onGenerateOtp,
    onKeyDown,
    openCountriesDrawer,
    selectedCountry,
    setSelectedCountry,
    textHandlers,
  };
};
