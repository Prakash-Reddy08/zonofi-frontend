import { ZoButton } from '@zonofi/zo-components/input/zo-button/zo-button';
import React, { useCallback, useEffect, useState } from 'react';
import { SVGS } from '../assets';
import './splash-screen-phone.scss';
import { ZoInputText } from '../zo-input-text-temp/zo-input-text-temp';
import { useSwipeable } from 'react-swipeable';
import { useSendOTPMutation } from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';
import { SellerDetails } from '@zonofi/zo-types';

interface SplashScreenProps {
  description: string;
  goBack: () => void;
  goToNextScreen: () => void;
  heading: string;
  imageUrl: string;
  onUpdateValue?: (key: string, value: string | boolean) => void;
  primaryBtnText: string;
  screenNumber: number;
  secondaryBtnText: string;
  sellerDetails?: SellerDetails;
}

export const SplashScreenPhone: React.FC<SplashScreenProps> = ({
  description,
  goBack,
  goToNextScreen,
  heading,
  imageUrl,
  onUpdateValue,
  primaryBtnText,
  screenNumber,
  secondaryBtnText,
  sellerDetails,
}) => {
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
  }, [sellerDetails?.isEmail, loginVal, sendOtpReq, validateInput]);

  useEffect(() => {
    if (sendOtpRes.isSuccess) {
      if (sellerDetails?.isEmail) {
        if (sendOtpRes?.data?.email?.resendAttemptsLeft > 0) {
          navigate('/verifyOtp');
        } else if (sendOtpRes?.data?.email?.message) {
          setErrorMessage(sendOtpRes?.data?.email?.message);
        } else if (sendOtpRes?.data?.message) {
          setErrorMessage(sendOtpRes?.data?.message);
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
  }, [sellerDetails?.isEmail, navigate, sendOtpRes]);

  useEffect(() => {
    onUpdateValue && onUpdateValue('isEmail', isNaN(Number(loginVal?.[0])));
  }, [loginVal]);

  return (
    <div className="splash-screen-phone">
      <div className="splash-screen-phone-header">
        <img
          src={SVGS.ZotokLogo}
          alt=""
          className="splash-screen-phone-header-image"
        />
      </div>
      <div
        className="splash-screen-phone-body"
        style={screenNumber === 0 ? { paddingTop: '70px' } : {}}
        {...imageHandlers}
      >
        <img src={imageUrl} alt="" className="splash-screen-phone-body-image" />
      </div>
      <div className="splash-screen-phone-footer">
        <div className="splash-screen-phone-footer-text" {...textHandlers}>
          {heading.split('<br />').map((item) => (
            <span className="splash-screen-phone-footer-text-heading primary-font-bold">
              {item}
            </span>
          ))}
          {description.split('<br />').map((item) => (
            <span className="splash-screen-phone-footer-text-description primary-font-regular">
              {item}
            </span>
          ))}
        </div>
        <div className="splash-screen-phone-footer-buttons">
          <div className="splash-screen-phone-footer-identifier">
            <span
              className="identifier-circle"
              style={screenNumber === 0 ? { backgroundColor: '#32A7E8' } : {}}
            ></span>
            <span
              className="identifier-circle"
              style={screenNumber === 1 ? { backgroundColor: '#32A7E8' } : {}}
            ></span>
            <span
              className="identifier-circle"
              style={screenNumber === 2 ? { backgroundColor: '#32A7E8' } : {}}
            ></span>
            <span
              className="identifier-circle"
              style={screenNumber === 3 ? { backgroundColor: '#32A7E8' } : {}}
            ></span>
            <span
              className="identifier-circle"
              style={screenNumber === 4 ? { backgroundColor: '#32A7E8' } : {}}
            ></span>
          </div>
          <div className="splash-screen-phone-footer-input">
            <ZoInputText
              name=""
              focusInput={true}
              inputFieldProps={{
                name: 'loginVal',
                value: loginVal,
                onChange: (e: { target: { value: string } }) => {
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
                },
                maxLength: !sellerDetails?.isEmail ? 10 : undefined,
              }}
              onBlur={() => {}}
              placeholder="Enter Mobile no / Email"
              startAdornment={sellerDetails?.isEmail ? '' : '+91'}
              containerStyles={{
                backgroundColor: '#ffffff',
                borderRadius: '6px',
              }}
              error={inputErrors?.isError}
              helperText={inputErrors?.errorMsg}
              helperTextProps={{
                style: {
                  color: '#DD360C',
                },
              }}
              showIcon={inputErrors?.isError}
            />
            <ZoButton
              className="input-button"
              label={''}
              onClick={onGenerateOtp}
              startIcon={<img src={SVGS.RightArrowIcon} alt="" />}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
