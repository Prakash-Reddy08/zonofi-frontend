import { Strings, checkWebConnectivity, SHARED_SVGS } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useMemo, useState } from 'react';
import OtpLockMessage from '../otp-lock-message/otp-lock-message';
import {
  emailValidate,
  mobileNumberValidate,
  valueRequired,
} from '@zonofi/common';
import { LoginFormInputField } from './login-form-input-field';
import { Button } from '@mui/material';
import './login-form.scss';
import { useLogin } from '@zonofi/functional-core';
import { AuthChannel } from '@zonofi/seller-rtk-store';

export interface LoginFormProps {
  navigateToOtpScreen: (
    value: string,
    isMobile?: boolean,
    mfaStatus?: boolean,
    isPhoneAvailable?: boolean,
    isEmailAvailable?: boolean
  ) => void;
}

const mobileNumberRegex = /^[0-9]{10}$/;

export const LoginForm: React.FC<LoginFormProps> = ({
  navigateToOtpScreen,
}) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const {
    onSubmit: onSubmitClick,
    error,
    isLoading,
    onClearError,
  } = useLogin({
    isInternetConnected: isOnline,
    onNavigate: (mfaStatus: boolean, notAvailableChannel?: AuthChannel) => {
      const isPhoneAvailable =
        !notAvailableChannel && notAvailableChannel !== 'mobile';
      const isEmailAvailable =
        !notAvailableChannel && notAvailableChannel !== 'email';
      navigateToOtpScreen(
        value,
        isMobile,
        mfaStatus,
        isPhoneAvailable,
        isEmailAvailable
      );
    },
  });
  const [isValid, setIsValid] = useState(false);
  const [value, setValue] = useState('');
  const [isMobile, setIsMobile] = useState(!_.isNaN(Number(value[0])));

  const onSubmit = () => {
    onSubmitClick({
      authChannel: isMobile ? 'mobile' : 'email',
      mobile: `091${value}`,
      email: value,
    });
  };

  useEffect(() => {
    // Update network status
    const handleStatusChange = () => {
      setIsOnline(navigator.onLine);
    };
    checkWebConnectivity(handleStatusChange);
  }, [isOnline]);

  const isBtnDisabled = useMemo(() => {
    return (
      isLoading ||
      error.disabled ||
      (isMobile ? !mobileNumberRegex.test(value) : !isValid)
    );
  }, [isLoading, error.disabled, isMobile, value, isValid]);

  return (
    <div className="login-form">
      <div className="container">
        <div className="center">
          <img src={SHARED_SVGS.ZotokCircle} className="svg" alt="logo" />
          <div className="regular16 primary-font-regular">
            {Strings.WELCOME_MESSAGE_ZONO_DIGITAL}
          </div>
        </div>
        <div className="center">
          <div className="bold20 primary-font-bold">
            {Strings.LETS_GET_STARTED}
          </div>
        </div>
        <div className="center">
          <LoginFormInputField
            label={Strings.MOBILE_OR_EMAIL}
            initialValue={value}
            validationRules={[
              valueRequired,
              isMobile ? mobileNumberValidate : emailValidate,
            ]}
            prefix={value?.length && isMobile ? Strings.MOBILE_PREFIX : ''}
            onValidate={(isValid, text) => {
              setIsMobile(!isNaN(Number(text[0])));
              setValue(text);
              setIsValid(isValid);
              onClearError();
            }}
            maxLength={isMobile ? 10 : undefined}
            onSubmitEditing={isBtnDisabled ? () => {} : onSubmit}
          />
          <div className="regular12 primary-font-regular">
            {Strings.FOUR_DIGIT_CODE_SENT}
          </div>
        </div>
        {error?.errorMessage && (
          <div className="center error-container">
            {error?.locked?.timeLeft ? (
              <OtpLockMessage
                error={error.errorMessage}
                timeLeft={error.locked.timeLeft}
                uom={error.locked.uom}
                onClearError={onClearError}
              />
            ) : (
              <div className="error primary-font-bold">
                {error?.errorMessage}
              </div>
            )}
          </div>
        )}
      </div>
      <Button
        className={`button-container ${
          isBtnDisabled ? 'button-disabled' : 'button-active'
        }`}
        onClick={onSubmit}
      >
        <span
          className={`button-text primary-font-bold ${
            isBtnDisabled ? 'text-disabled' : 'text-active'
          }`}
        >
          {isLoading ? 'Sending OTP...' : Strings.GENERATE_OTP}
        </span>
      </Button>
    </div>
  );
};

export default LoginForm;
