import { useSendOTPMutation } from '@zonofi/seller-rtk-store';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { AuthChannel } from '@zonofi/seller-rtk-store';
import { useIsMobile } from './use-is-mobile';

interface useSplashScreenProps {
  onUpdateValue?: (key: string, value: string | boolean) => void;
  slides: {
    title: JSX.Element;
    media: {
      desktop: string;
      mobile: string;
    };
    description: JSX.Element;
  }[];
}

export const useSplashScreen = ({
  onUpdateValue,
  slides,
}: useSplashScreenProps) => {
  const isMobile = useIsMobile();
  const totalSlides = slides.length;
  const navigate = useNavigate();
  const mediaRefs = useRef<(HTMLImageElement | null)[]>([]);
  const loaderRefs = useRef<(HTMLDivElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [inputErrors, setInputErrors] = useState<{
    isError: boolean;
    errorMsg: string;
  }>({
    isError: false,
    errorMsg: '',
  });
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [loginVal, setLoginVal] = useState<string>('');
  const [sendOtpReq, sendOtpRes] = useSendOTPMutation();

  const validateInput = useCallback(
    (val: string): boolean => {
      // Ensure input is numeric and exactly 10 digits
      const isNumeric = /^\d+$/.test(val);
      const isValid = isNumeric && val?.length === 10;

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
    [setInputErrors],
  );

  const preloadMedia = (index: number) => {
    const media = mediaRefs.current[index];
    if (media && !media.classList.contains('loaded')) {
      const src = media.src;
      media.src = '';
      media.src = src;
    }
  };

  const updateSlide = (index: number) => {
    setCurrentSlide(index);
    preloadMedia(index + 1);
  };

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      updateSlide(currentSlide + 1);
    }
  };

  const previousSlide = () => {
    if (currentSlide > 0) updateSlide(currentSlide - 1);
  };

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
    onUpdateValue?.('phoneNumber', `091${value}`);

    // Clear or validate error message
    if (value.length === 0) {
      setInputErrors({ isError: false, errorMsg: '' });
    } else if (inputErrors?.isError) {
      validateInput(value);
    }

    setLoginVal(value);
  };

  const onGenerateOtp = useCallback(() => {
    const isValid = validateInput(loginVal || '');

    const payload = {
      authChannel: 'mobile' as AuthChannel,
      mobile: `091${loginVal}`,
      isSelfOnboarding: true,
    };

    onUpdateValue?.('phoneNumber', `091${loginVal}`);

    if (isValid) {
      sendOtpReq({ ...payload });
    }
  }, [loginVal, validateInput, onUpdateValue, sendOtpReq]);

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
  }, [onGenerateOtp]);

  useEffect(() => {
    preloadMedia(0);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        previousSlide();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  useEffect(() => {
    const container = containerRef.current;
    let startX = 0;

    const handleTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const endX = e.changedTouches[0].clientX;
      const diff = startX - endX;
      const threshold = 50;

      if (Math.abs(diff) > threshold) {
        diff > 0 ? nextSlide() : previousSlide();
      }
    };

    container?.addEventListener('touchstart', handleTouchStart);
    container?.addEventListener('touchend', handleTouchEnd);

    return () => {
      container?.removeEventListener('touchstart', handleTouchStart);
      container?.removeEventListener('touchend', handleTouchEnd);
    };
  }, [currentSlide]);

  return {
    inputErrors,
    isSendingOtp: sendOtpRes?.isLoading,
    loginVal,
    navigateToLogin,
    onChange,
    onGenerateOtp,
    onKeyDown,
    containerRef,
    currentSlide,
    isMobile,
    loaderRefs,
    mediaRefs,
    nextSlide,
    previousSlide,
    totalSlides,
    updateSlide,
  };
};
