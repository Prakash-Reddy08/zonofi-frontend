import React from 'react';
import { SignUpContainer } from '../sign-up-container/sign-up-container';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import './sign-up-now.scss';
import { useSignUpNow } from './hooks/use-sign-up-now';
import { isEmpty } from 'lodash';
import OtpInput from 'react-otp-input';
import { SHARED_SVGS } from '@zonofi/shared';

interface SignUpNowProps {
  setIsOtpVerified: (val: boolean) => void;
  onUpdateValue: (key: string, value: string) => void;
}

export const SignUpNow: React.FC<SignUpNowProps> = ({
  setIsOtpVerified,
  onUpdateValue,
}) => {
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
    showResendOtpButton,
    resendEnabled,
    errorMessage,
    resendOTPInput,
  } = useSignUpNow({ setIsOtpVerified, onUpdateValue });

  return (
    <SignUpContainer>
      <div className="sign-up-now">
        <div className="sign-up-now-heading">
          <span className="primary-font-bold seller-font-size-heading">
            Sign up now
          </span>
          <span className="primary-font-regular">
            Get 15 days trial, then 3 months for ₹15,000.
          </span>
        </div>
        <div className="sign-up-now-inputs">
          <ZoInputText
            title={'Mobile Number / Email Id'}
            name={'email'}
            required={true}
            startAdornment={isEmail ? '' : '+91'}
            value={loginVal}
            onBlur={(val: string) => {}}
            helperText="Only phone number flow is implemented for now"
            focusInput={!showOtpInput}
            disabled={showOtpInput}
            inputFieldProps={{
              name: 'loginVal',
              value: loginVal,
              onChange: (e: { target: { value: string } }) => {
                const value = e.target.value;
                // const value = e.target.value.replace(/\D/g, ''); // Remove non-numeric characters
                if (!isEmail && value.length <= 10) {
                  // Allow only up to 10 digits
                  setLoginVal(value);
                } else {
                  setLoginVal(value);
                }
              },
              maxLength: !isEmail ? 10 : undefined,
            }}
          />
          {!showOtpInput && (
            <>
              {errorMessage && (
                <span className="error-message primary-font-semibold">
                  {errorMessage}
                </span>
              )}
              <ZoButton
                onClick={onGenerateOtp}
                isLoading={sendOtpAPIResponse?.isLoading}
                label={'Generate OTP'}
                className="sign-up-now-btn"
                disabled={
                  isEmail
                    ? isEmpty(loginVal)
                    : isEmpty(loginVal) && loginVal?.length !== 10
                }
              />
            </>
          )}
          {showOtpInput && (
            <>
              <div className="otp-input-container">
                <span>
                  Please enter 4 digit code sent to your mobile number
                </span>
                <OtpInput
                  value={otpToLogin}
                  onChange={setOtpToLogin}
                  numInputs={4}
                  inputType="number"
                  shouldAutoFocus={true}
                  renderInput={(props) => <input {...props} />}
                  renderSeparator={<> </>}
                  containerStyle={{
                    width: '100%',
                    gap: 12,
                  }}
                  inputStyle={{
                    flex: 1,
                    height: 55,
                    borderRadius: 5,
                    border: '1px solid #bebebe',
                    fontSize: 16,
                  }}
                />
              </div>
              <div className="otp-resend-timer-wrapper">
                {timer > 0 ? (
                  <span className="otp-resend-timer-wrapper-text primary-font-semibold seller-font-size-medium">
                    Resend OTP in: {formatTime(timer)}
                  </span>
                ) : (
                  <span className="primary-font-semibold seller-font-size-medium">
                    Resend OTP in 0:00
                  </span>
                )}
                {showResendOtpButton && (
                  <ZoButton
                    onClick={resendOTPInput}
                    disabled={!resendEnabled}
                    label={'Resend OTP'}
                    className="resend-otp-btn"
                    variant="secondary"
                  />
                )}
              </div>
              {errorMessage && (
                <span className="error-message primary-font-semibold">
                  {errorMessage}
                </span>
              )}
              <ZoButton
                onClick={onVerifyOtp}
                isLoading={verifyOtpAPIResponse?.isLoading}
                label={'Verify OTP'}
                className="sign-up-now-btn"
                disabled={
                  isEmpty(otpToLogin) || verifyOtpAPIResponse?.isLoading
                }
              />
            </>
          )}
        </div>
      </div>
    </SignUpContainer>
  );
};
