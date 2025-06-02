import React from 'react';
import { SignUpContainer } from '../sign-up-container/sign-up-container';
// import {  ZoInputText } from '@zonofi/zo-components/input/zo-input-text/zo-input-text';
// import { ZoButton } from '@zonofi/zo-components/input/zo-button/zo-button'; 

import './sign-up-now.scss';
import { useSignUpNow } from '@zonofi/gandalf-utilities';
import { isEmpty } from 'lodash';
import OtpInput from 'react-otp-input';
import { Button } from '@mui/material';
import { SellerDetails } from '@zonofi/zo-types';
import { useLocation, useNavigate } from 'react-router-dom';

interface SignUpNowProps {
  isWorkspaceApiLoading: boolean;
  onUpdateValue: (key: string, value: string | boolean) => void;
  sellerDetails: SellerDetails;
  onOtpVerified: () => void;
}

export const SignUpNow: React.FC<SignUpNowProps> = ({
  isWorkspaceApiLoading,
  onUpdateValue,
  sellerDetails,
  onOtpVerified,
}) => {
  const navigator = useNavigate();
  const {
    loginVal,
    setLoginVal,
    otpToLogin,
    setOtpToLogin,
    isEmail,
    onGenerateOtp,
    sendOtpAPIResponse,
    setShowOtpInput,
    showOtpInput,
    onVerifyOtp,
    verifyOtpAPIResponse,
    timer,
    formatTime,
    resendEnabled,
    errorMessage,
    resendOTPInput,
    setErrorMessage,
    inputErrors,
    setInputErrors,
    validateInput,
  } = useSignUpNow({ onOtpVerified, onUpdateValue, sellerDetails });
  const location = useLocation();
  const isLoginScreen = location.pathname === '/login';
  const navigate = useNavigate();

  return (
    <SignUpContainer
      setErrorMessage={() => {}}
      setInputErrors={() => {}}
      setShowOtpInput={() => {}}
      otpScreen={true}
    >
      <div className="sign-up-now">
        <div className="sign-up-now-heading">
          <span className="primary-font-semibold seller-font-size-heading heading">
            {isLoginScreen ? 'Login to Zötok!' : 'Join Zötok in Seconds'}
          </span>
          <span className="primary-font-regular seller-font-size-medium sub-heading">
            {isLoginScreen
              ? 'You can do much more than just bulk messages on WhatsApp'
              : 'Just enter your email or phone number. Try it free for 15 days.'}
          </span>
        </div>
        <div className="sign-up-now-inputs">
          {!showOtpInput && (
            <></>
            // <ZoInputText
            //   title={'Mobile Number / Email Id'}
            //   name={'email'}
            //   required={true}
            //   startAdornment={isEmail ? '' : '+91'}
            //   value={loginVal}
            //   onBlur={(val: string) => {}}
            //   focusInput={!showOtpInput}
            //   disabled={showOtpInput}
            //   error={inputErrors?.isError}
            //   helperText={inputErrors?.errorMsg}
            //   helperTextProps={{
            //     style: {
            //       color: '#DD360C',
            //     },
            //   }}
            //   showIcon={inputErrors?.isError}
            //   inputFieldProps={{
            //     name: 'loginVal',
            //     value: loginVal,
            //     onChange: (e: { target: { value: string } }) => {
            //       let value;
            //       if (!isEmail) {
            //         value = e.target.value.replace(/\D/g, '');
            //       } else {
            //         value = e.target.value;
            //       }
            //       console.log(errorMessage, value, '23 errorMessage');
            //       inputErrors?.isError && validateInput(value);
            //       setLoginVal(value);
            //     },
            //     maxLength: !isEmail ? 10 : undefined,
            //   }}
            // />
            
          )}
          {showOtpInput && (
            
            <div className="sign-up-now-inputs-change">
              <span className="sign-up-now-inputs-change-heading primary-font-regular">
                Mobile Number / Email Id<span>*</span>
              </span>
              <div className="sign-up-now-inputs-change-number">
                <span className="sign-up-now-inputs-change-number-text primary-font-regular">{`${
                  !isEmail ? '+91 ' : ''
                }${loginVal}`}</span>
                <Button
                  className="sign-up-now-inputs-change-number-button primary-font-regular"
                  variant="text"
                  onClick={() => {
                    setShowOtpInput(false);
                    setErrorMessage('');
                  }}
                >
                  <span className="primary-font-regular">Change</span>
                </Button>
              </div>
            </div>
          )}
          {!showOtpInput && (
            <>
              {errorMessage && (
                <span className="error-message font-12-regular-red">
                  {errorMessage}
                </span>
              )}
              {/* <ZoButton
                onClick={onGenerateOtp}
                isLoading={sendOtpAPIResponse?.isLoading}
                label={'Generate OTP'}
                className="sign-up-now-btn primary-font-semibold"
                disabled={
                  isEmail
                    ? isEmpty(loginVal)
                    : isEmpty(loginVal) && loginVal?.length !== 10
                }
              /> */}
            </>
          )}
          {showOtpInput && (
            <>
              <div className="otp-input-container">
                <span style={{ color: errorMessage ? '#DD360C' : '#454545' }}>
                  {`Please enter 4 digit code sent to your ${
                    isEmail ? 'email id' : 'mobile number'
                  }`}
                </span>
                <OtpInput
                  value={otpToLogin}
                  onChange={setOtpToLogin}
                  numInputs={4}
                  inputType="number"
                  shouldAutoFocus={
                    sendOtpAPIResponse?.data?.mobile?.otp ||
                    sendOtpAPIResponse?.data?.email?.otp
                      ? false
                      : true
                  }
                  renderInput={(props) => <input {...props} />}
                  renderSeparator={<> </>}
                  containerStyle={{
                    width: '100%',
                    gap: 12,
                  }}
                  inputStyle={{
                    flex: 1,
                    height: 42,
                    borderRadius: 6,
                    border: '1px solid #bebebe',
                    fontSize: 16,
                    fontFamily: 'Segoe-UI-VF',
                    fontWeight: '600',
                  }}
                />
                {errorMessage && (
                  <span
                    className="input_text__helper-text font-12-regular-red"
                    style={{ color: '#DD360C' }}
                  >
                    <span className="input_text__helper-icon">
                      <img
                        style={{ transform: 'translateY(1px)' }}
                        // src={SHARED_SVGS.InputInfoError}
                        alt={'Error Icon'}
                      />
                    </span>

                    {errorMessage}
                  </span>
                )}
              </div>
              <div className="otp-resend-timer-wrapper">
                {timer > 0 ? (
                  <span className="otp-resend-timer-wrapper-text primary-font-regular seller-font-size-regular">
                    Resend OTP in: {formatTime(timer)}
                  </span>
                ) : (
                  <span
                    className="primary-font-regular seller-font-size-regular"
                    style={{ color: '#8c8c8c' }}
                  >
                    Resend OTP in 0:00
                  </span>
                )}
                {/* <div
                  onClick={resendOTPInput}
                  disabled={!resendEnabled}
                  label={'Resend OTP'}
                  className="resend-otp-btn primary-font-semibold"
                  variant="secondary"
                /> */}
              </div>
              {errorMessage && (
                <span className="error-message primary-font-semibold">
                  {showOtpInput && errorMessage}
                </span>
              )}
              {/* <ZoButton
                onClick={onVerifyOtp}
                isLoading={
                  verifyOtpAPIResponse?.isLoading || isWorkspaceApiLoading
                }
                label={'Verify OTP'}
                className="sign-up-now-btn primary-font-semibold"
                disabled={
                  isEmpty(otpToLogin) || verifyOtpAPIResponse?.isLoading
                }
              /> */}
            </>
          )}
          {showOtpInput &&
            sendOtpAPIResponse?.data?.message &&
            sendOtpAPIResponse?.data?.message !==
              'We already found an account with the Mobile/email' &&
            sendOtpAPIResponse?.data?.message !==
              `Sorry we couldn't find your details. please sign-up to experience zotok` && (
              <button
                type="button"
                className="login-container"
                onClick={() => navigator('/login')}
              >
                <span className="login-container-text">Login</span>
              </button>
            )}
        </div>

        {!isLoginScreen && (
          <span
            style={{
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onClick={() => {
              setShowOtpInput(false);
              setErrorMessage('');
              setInputErrors({
                isError: false,
                errorMsg: '',
              });
              navigate('/login');
            }}
            className="sign-up-container-terms seller-font-size-regular"
          >
            Already have an account?
            <a
              target="_blank"
              style={{
                textDecoration: 'underline',
                marginLeft: '4px',
                cursor: 'pointer',
              }}
            >
              Login
            </a>
          </span>
        )}
      </div>
    </SignUpContainer>
  );
};
