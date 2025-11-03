import React from 'react';
import { ZoHubInputText } from '../zo-hub-input/zo_hub_input';
import { ZoButton } from '@zonofi/zo-components/input/zo-button/zo-button';
import './login.scss';
import { isEmpty } from 'lodash';
import OtpInput from 'react-otp-input';
import { Button } from '@mui/material';
import { SellerDetails } from '@zonofi/zo-types';
import { useNavigate } from 'react-router-dom';
import { CommonButton } from '../common-button/common-button';
import { CountriesList } from '../countries-list/countries-list';
import { SwipeableDrawer } from '../swipeable-drawer/swipeable-drawer';
import { digitCounts } from '@zonofi/i18n';
import { useLogin } from './hooks/use-login';
import { SVGS } from '../assets';
import { SignUpContainer } from '../sign-up-container';
import { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { SerializedError } from '@reduxjs/toolkit';

interface SendOTPRequest {
  mobile?: string;
  authChannel?: any;
  email?: string;
  inviteId?: string;
  doCreateUser?: boolean;
  message?: string;
}

interface SendOTPResponse {
  mfaStatus: boolean;
  channel: any;
  mobile: any;
  email: any;
  resendOtpCount?: number;
  lastResendAttempt?: string;
  uom?: string;
  sendOtp?: boolean;
  communicationUp?: boolean;
  message?: string;
  timeLeft?: number;
  status?: string;
  attemptsLeft?: number;
  resendAttemptsLeft?: number;
  loginAttemptsLeftMessage?: string;
  otp: number;
  temptoken: string;
}

interface SendOTPMutationState {
  data?: SendOTPResponse;
  error?: FetchBaseQueryError | SerializedError;
  isLoading: boolean;
  isUninitialized: boolean;
  isSuccess: boolean;
  isError: boolean;
  status: 'uninitialized' | 'pending' | 'fulfilled' | 'rejected';
  reset: () => void;
}

interface SignUpNowProps {
  isWorkspaceApiLoading: boolean;
  onUpdateValue: (key: string, value: string | boolean) => void;
  sellerDetails: Partial<SellerDetails>;
  onOtpVerified: () => void;
  useResendOTPMutation: any;
  useSendOTPMutation: any;
  useVerifyOTPMutation: any;
  sendOTPAPI: (
    arg: SendOTPRequest
  ) => Promise<
    { data: SendOTPResponse } | { error: SerializedError | FetchBaseQueryError }
  >;
  sendOTPAPIResponse: SendOTPMutationState;
}

export const SignUpNow: React.FC<SignUpNowProps> = ({
  isWorkspaceApiLoading,
  onUpdateValue,
  sellerDetails,
  onOtpVerified,
  useResendOTPMutation,
  useSendOTPMutation,
  useVerifyOTPMutation,
  sendOTPAPI,
  sendOTPAPIResponse,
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
    validateInput,
    isLoginScreen,
    setIsLoginScreen,
    isLoading,
    selectedCountry,
    setSelectedCountry,
    countryDrawerOpen,
    openCountriesDrawer,
    closeCountriesDrawer,
    mobileInputRef,
  } = useLogin({
    onOtpVerified,
    onUpdateValue,
    sellerDetails,
    useResendOTPMutation,
    useSendOTPMutation,
    useVerifyOTPMutation,
  });

  return (
    <SignUpContainer
      setErrorMessage={() => {}}
      setInputErrors={() => {}}
      setShowOtpInput={() => {}}
      otpScreen={true}
      setIsLoginScreen={setIsLoginScreen}
      isLoading={isLoading}
    >
      <div className="sign-up-now">
        <div className="sign-up-now-heading">
          <span className="font-semibold seller-font-size-heading heading">
            Login to ZöTok!
          </span>
          <span className="font-regular seller-font-size-medium sub-heading">
            You can do much more than just bulk messages on WhatsApp
          </span>
        </div>
        <div className="sign-up-now-inputs">
          {!showOtpInput && (
            <>
              <div ref={mobileInputRef}>
                <ZoHubInputText
                  title={
                    isLoginScreen ? 'Mobile Number / Email Id' : 'Mobile Number'
                  }
                  name={'email'}
                  required={true}
                  startAdornment={
                    !isEmail ? (
                      <span
                        onClick={() =>
                          countryDrawerOpen
                            ? closeCountriesDrawer()
                            : openCountriesDrawer()
                        }
                        className="input-dial-code"
                      >
                        {`${selectedCountry?.dial_code} (${selectedCountry?.code})`}{' '}
                        <img src={SVGS.ArrowDownBlack} alt="" />{' '}
                      </span>
                    ) : null
                  }
                  value={loginVal}
                  onBlur={(val: string) => {}}
                  focusInput={!showOtpInput}
                  disabled={showOtpInput}
                  error={inputErrors?.isError}
                  helperText={inputErrors?.errorMsg}
                  helperTextProps={{
                    style: {
                      color: '#DD360C',
                    },
                  }}
                  showIcon={inputErrors?.isError}
                  inputFieldProps={{
                    name: 'loginVal',
                    value: loginVal,
                    onChange: (e: { target: { value: string } }) => {
                      let value;
                      if (!isEmail) {
                        value = e.target.value.replace(/\D/g, '');
                      } else {
                        value = e.target.value;
                      }
                      inputErrors?.isError && validateInput(value);
                      if (!isLoginScreen && isNaN(Number(value))) {
                        setErrorMessage('Please enter a valid mobile number');
                      } else if (isLoginScreen) {
                        setErrorMessage('');
                        setLoginVal(value);
                      } else if (!isLoginScreen && !isNaN(Number(value))) {
                        setErrorMessage('');
                        setLoginVal(value);
                      }
                    },
                    maxLength: !isEmail
                      ? digitCounts[selectedCountry?.code]
                      : undefined,
                  }}
                />
              </div>

              <SwipeableDrawer
                open={countryDrawerOpen}
                anchorRef={mobileInputRef}
                openDrawer={openCountriesDrawer}
                closeDrawer={closeCountriesDrawer}
              >
                <CountriesList
                  closeCountriesDrawer={closeCountriesDrawer}
                  selectedCountry={selectedCountry}
                  setSelectedCountry={setSelectedCountry}
                  showCountryCode={true}
                />
              </SwipeableDrawer>
            </>
          )}
          {showOtpInput && (
            <div className="sign-up-now-inputs-change">
              <span className="sign-up-now-inputs-change-heading font-regular">
                Mobile Number / Email Id<span>*</span>
              </span>
              <div className="sign-up-now-inputs-change-number">
                <span className="sign-up-now-inputs-change-number-text font-regular">{`${
                  !isEmail ? selectedCountry?.dial_code : ''
                }${loginVal}`}</span>
                <Button
                  className="sign-up-now-inputs-change-number-button font-regular"
                  variant="text"
                  onClick={() => {
                    setShowOtpInput(false);
                    setErrorMessage('');
                  }}
                >
                  <span className="font-regular">Change</span>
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
              <CommonButton
                onPress={onGenerateOtp}
                loading={sendOtpAPIResponse?.isLoading}
                text="Continue"
                style={{ border: '0px', fontFamily: 'Segoe-UI-SemiBold' }}
                buttonStyle="sign-up-now-btn font-semibold"
                disabled={
                  isEmail
                    ? isEmpty(loginVal)
                    : isEmpty(loginVal) && loginVal?.length !== 10
                }
                spinnerColor="white"
              />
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
                  <span className="error-message font-semibold">
                    {showOtpInput && errorMessage}
                  </span>
                )}
              </div>
              <div className="otp-resend-timer-wrapper">
                {timer > 0 ? (
                  <span className="otp-resend-timer-wrapper-text font-regular seller-font-size-regular">
                    Resend OTP in: {formatTime(timer)}
                  </span>
                ) : (
                  <span
                    className="font-regular seller-font-size-regular"
                    style={{ color: '#8c8c8c' }}
                  >
                    Resend OTP in 0:00
                  </span>
                )}
                <ZoButton
                  onClick={resendOTPInput}
                  disabled={!resendEnabled}
                  label={'Resend OTP'}
                  className="resend-otp-btn font-semibold"
                  variant="secondary"
                />
              </div>
              <ZoButton
                onClick={onVerifyOtp}
                isLoading={
                  verifyOtpAPIResponse?.isLoading || isWorkspaceApiLoading
                }
                label={'Verify OTP'}
                className="sign-up-now-btn font-semibold"
                disabled={
                  isEmpty(otpToLogin) || verifyOtpAPIResponse?.isLoading
                }
              />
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
      </div>
    </SignUpContainer>
  );
};
