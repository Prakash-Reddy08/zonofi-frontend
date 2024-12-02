import { useSendOTPMutation } from '@zonofi/seller-rtk-store';
import { Strings, checkWebConnectivity, SHARED_SVGS } from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useMemo, useState } from 'react';
import OtpLockMessage from '../otp-lock-message/otp-lock-message';
import { useLocation } from 'react-router-dom';
import {
  emailValidate,
  mobileNumberValidate,
  valueRequired,
} from '@zonofi/common';
import { LoginFormInputField } from './login-form-input-field';
import { Button } from '@mui/material';
import './login-form.scss';
import { useLogin } from '@zonofi/functional-core';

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
  const { onSubmit: onSubmitClick } = useLogin({
    isInternetConnected: isOnline,
  });
  const [isValid, setIsValid] = useState(false);
  const [value, setValue] = useState('');
  const [isMobile, setIsMobile] = useState(!_.isNaN(Number(value[0])));
  const [error, setError] = useState('');
  const [post, response] = useSendOTPMutation();
  const [locked, setLocked] = useState(false);
  // const [disableBtn, setDisableBtn] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ time: 0, uom: 'minutes' });
  const location = useLocation();
  const onSubmit = () => {
    onSubmitClick({
      authChannel: isMobile ? 'mobile' : 'email',
      mobile: `091${value}`,
      email: value,
    });
    // isMobile
    //   ? post({ authChannel: 'mobile', mobile: `091${value}` })
    //   : post({ authChannel: 'email', email: value });
    // setDisableBtn(true);
  };

  useEffect(() => {
    // Update network status
    const handleStatusChange = () => {
      setIsOnline(navigator.onLine);
    };
    checkWebConnectivity(handleStatusChange);
  }, [isOnline]);

  useEffect(() => {
    if (!isOnline) {
      setError(Strings.CONNECTION_ERROR_OTP_FAILED);
    } else if (response.isSuccess && response.data) {
      // Check if MFA is enabled/exists
      if (response?.data?.mfaStatus) {
        // MFA is enabled

        // Check if mobile is locked
        if (
          response?.data?.channel?.isPhoneAvailable &&
          response?.data?.mobile?.sendOtp === undefined
        ) {
          setError(response?.data?.mobile?.message);
          setLocked(true);
          setTimeLeft({
            time: response?.data?.mobile?.timeLeft,
            uom: response?.data?.mobile?.uom,
          });
          return;
        }
        // Check if email is locked
        if (
          response?.data?.channel?.isEmailAvailable &&
          response?.data?.email?.sendOtp === undefined
        ) {
          setError(response?.data?.email?.message);
          setLocked(true);
          setTimeLeft({
            time: response?.data?.email?.timeLeft,
            uom: response?.data?.email?.uom,
          });
          return;
        }

        // Check if logged in through mobile or email
        if (isMobile) {
          if (response?.data?.mobile?.sendOtp) {
            setError('');
            navigateToOtpScreen(
              value,
              isMobile,
              response?.data?.mfaStatus,
              response?.data?.channel?.isPhoneAvailable,
              response?.data?.channel?.isEmailAvailable
            );
          } else if (response?.data?.mobile?.message) {
            setError(response?.data?.mobile?.message);
            setLocked(true);
            setTimeLeft({
              time: response?.data?.mobile?.timeLeft,
              uom: response?.data?.mobile?.uom,
            });
          }
        } else {
          if (response?.data?.email?.sendOtp) {
            setError('');
            navigateToOtpScreen(
              value,
              isMobile,
              response?.data?.mfaStatus,
              response?.data?.channel?.isPhoneAvailable,
              response?.data?.channel?.isEmailAvailable
            );
          } else if (response?.data?.email?.message) {
            setError(response?.data?.email?.message);
            setLocked(true);
            setTimeLeft({
              time: response?.data?.email?.timeLeft,
              uom: response?.data?.email?.uom,
            });
          }
        }
      } else {
        // MFA is not enabled

        // Check if logged in through mobile
        if (
          isMobile &&
          !_.isUndefined(response?.data?.mobile) &&
          Object.keys(response?.data?.mobile)
        ) {
          if (response?.data?.mobile?.sendOtp) {
            setError('');
            navigateToOtpScreen(value, isMobile);
          } else if (response?.data?.mobile?.message) {
            setError(response?.data?.mobile?.message);
            setLocked(true);
            setTimeLeft({
              time: response?.data?.mobile?.timeLeft,
              uom: response?.data?.mobile?.uom,
            });
          }
        }
        // Check if logged in through email
        else if (
          !_.isUndefined(response?.data?.email) &&
          Object.keys(response?.data?.email)
        ) {
          if (response?.data?.email?.sendOtp) {
            setError('');
            navigateToOtpScreen(value, isMobile);
          } else if (response?.data?.email?.message) {
            setError(response?.data?.email?.message);
            setLocked(true);
            setTimeLeft({
              time: response?.data?.email?.timeLeft,
              uom: response?.data?.email?.uom,
            });
          }
        }
        // // Old sendotp API
        // else {
        //   if (response?.data?.sendOtp) {
        //     setError('');
        //     navigateToOtpScreen(value, isMobile);
        //   } else if (response?.data?.message) {
        //     setError(response?.data?.message);
        //     setLocked(true);
        //     setTimeLeft({
        //       time: response?.data?.timeLeft || 0,
        //       uom: response?.data?.uom || '',
        //     });
        //   }
        // }
      }
    } else if (response.isError && response.error) {
      // @ts-ignore
      setError(response.error?.data?.message);
    }
  }, [isOnline, response]);

  useEffect(() => {
    if (location?.state?.error) {
      setError(location?.state?.error);
    }
  }, []);

  const isBtnDisabled = useMemo(() => {
    return (
      response?.isLoading ||
      locked ||
      (isMobile ? !mobileNumberRegex.test(value) : !isValid)
    );
  }, [response, locked, value, isValid]);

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
              setLocked(false);
              setError('');
              setIsValid(isValid);
            }}
            maxLength={isMobile ? 10 : undefined}
            onSubmitEditing={isBtnDisabled ? () => {} : onSubmit}
          />
          <div className="regular12 primary-font-regular">
            {Strings.FOUR_DIGIT_CODE_SENT}
          </div>
        </div>
        {!error?.length && (
          <div className="center error-container">
            {locked ? (
              <OtpLockMessage
                error={error}
                timeLeft={timeLeft.time}
                uom={timeLeft.uom}
                setError={setError}
                setLocked={setLocked}
              />
            ) : (
              <div className="error primary-font-bold">{error}</div>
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
          {response.isLoading ? 'Sending OTP...' : Strings.GENERATE_OTP}
        </span>
      </Button>
    </div>
  );
};

export default LoginForm;
