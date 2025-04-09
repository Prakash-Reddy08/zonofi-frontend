import React, { useState } from 'react';
import { SignUpContainer } from '../sign-up-container/sign-up-container';
import { ZoButton, ZoInputText } from '@zonofi/zo-components';
import './sign-up-now.scss';
import { useSignUpNow } from './hooks/use-sign-up-now';
import { isEmpty } from 'lodash';
import OtpInput from 'react-otp-input';
import { SVGS } from '../assets';
import { GstinScreen } from '../gstin-screen/gstinScreen';

export const SignUpNow: React.FC = () => {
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
  } = useSignUpNow();

  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [gstin, setGstin] = useState('');

  // Function to handle OTP verification
  const handleVerifyOtp = () => {
    if (!isEmpty(otpToLogin) && otpToLogin.length === 4) {
      setIsOtpVerified(true); // Move to the next screen
    }
  };

  return (
    <SignUpContainer customClass={isOtpVerified? "custom":""}>
      <div className="sign-up-now">
        {!isOtpVerified ? (
          <>
            <div className="sign-up-now-heading">
              <span className="primary-font-semibold seller-font-size-heading">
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
                onBlur={(val: string) => { }}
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
              )}
              {showOtpInput && (
                <>
                  <span>Please enter 4 digit code sent to your mobile number</span>
                  <OtpInput
                    value={otpToLogin}
                    onChange={setOtpToLogin}
                    numInputs={4}
                    renderInput={(props) => <input {...props} />}
                    renderSeparator={<> </>}
                    containerStyle={{
                      width: '100%',
                      gap: 10,
                    }}
                    inputStyle={{
                      flex: 1,
                      height: 55,
                      borderRadius: 5,
                      border: '1px solid #bebebe',
                      fontSize: 16,
                    }}
                  />
                  <ZoButton
                    // onClick={() => { }}
                    onClick={handleVerifyOtp}
                    isLoading={false}
                    label={'Verify OTP'}
                    className="sign-up-now-btn"
                    disabled={isEmpty(otpToLogin)}
                  />
                </>
              )}
            </div>
          </>
        ) : (
          <GstinScreen gstin={gstin} setGstin={setGstin} />
        )}
      </div>
    </SignUpContainer>
  );
};
