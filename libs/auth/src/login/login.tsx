import React, { useEffect, useRef } from 'react';
import { ZoHubInputText } from '../zo-hub-input/zo_hub_input';
import './login.scss';
import { isEmpty } from 'lodash';
import OtpInput from 'react-otp-input';
import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { CommonButton } from '../common-button/common-button';
import { CountriesList } from '../countries-list/countries-list';
import { SwipeableDrawer } from '../swipeable-drawer/swipeable-drawer';
import { digitCounts } from '@zonofi/i18n';
import { SVGS } from '../assets';
import { SignUpContainer } from '../sign-up-container';
import { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { SerializedError } from '@reduxjs/toolkit';
import {
  ResendOTPMutationState,
  ResendOTPRequest,
  ResendOTPResponse,
  SendOTPMutationState,
  SendOTPRequest,
  SendOTPResponse,
  UserData,
  VerifyOTPMutationState,
  VerifyOTPRequest,
} from '../types/interface';
import { ZoButton } from '@zonofi/zo-components/input/zo-button/zo-button';
import { useLogin } from '@zonofi/common/hooks/use-login';

interface SignUpNowProps {
  areApisLoading?: boolean;
  emailOtp: string;
  isSellerApp?: boolean;
  mobileOtp: string;
  onVerifyOtpSuccess?: (data: UserData) => void;
  resendOTPApiRes: ResendOTPMutationState;
  resendOTPApiReq: (
    arg: ResendOTPRequest
  ) => Promise<
    | { data: ResendOTPResponse }
    | { error: SerializedError | FetchBaseQueryError }
  >;
  sendOTPAPI: (
    arg: SendOTPRequest
  ) => Promise<
    { data: SendOTPResponse } | { error: SerializedError | FetchBaseQueryError }
  >;
  sendOTPAPIResponse: SendOTPMutationState;
  verifyOTPApiRes: VerifyOTPMutationState;
  verifyOTPApiReq: (
    arg: VerifyOTPRequest
  ) => Promise<
    { data: UserData } | { error: SerializedError | FetchBaseQueryError }
  >;
}

export const SignUpNow: React.FC<SignUpNowProps> = ({
  areApisLoading,
  emailOtp,
  isSellerApp,
  mobileOtp,
  onVerifyOtpSuccess,
  resendOTPApiRes,
  resendOTPApiReq,
  sendOTPAPI,
  sendOTPAPIResponse,
  verifyOTPApiRes,
  verifyOTPApiReq,
}) => {
  const navigator = useNavigate();
  const mobileInputRef = useRef<HTMLDivElement | null>(null);
  const {
    loginVal,
    setLoginVal,
    otpToLogin,
    setOtpToLogin,
    isEmail,
    onGenerateOtp,
    setShowOtpInput,
    showOtpInput,
    onVerifyOtp,
    timer,
    formatTime,
    resendEnabled,
    errorMessage,
    resendOTPInput,
    setErrorMessage,
    inputErrors,
    validateInput,
    isLoading,
    selectedCountry,
    setSelectedCountry,
    countryDrawerOpen,
    openCountriesDrawer,
    closeCountriesDrawer,
  } = useLogin({
    emailOtp,
    mobileOtp,
    onVerifyOtpSuccess,
    resendOTPApiRes,
    resendOTPApiReq,
    sendOTPAPI,
    sendOTPAPIResponse,
    verifyOTPApiRes,
    verifyOTPApiReq,
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        if (showOtpInput) {
          onVerifyOtp();
        } else {
          onGenerateOtp();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onGenerateOtp, onVerifyOtp, showOtpInput]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const anchorEl = mobileInputRef.current;
      const drawerEl = document.querySelector('.countries-list'); // Adjust selector if needed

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

  return (
    <SignUpContainer
      isLoading={!isSellerApp && isLoading}
      isSellerApp={isSellerApp}
      otpScreen={showOtpInput}
    >
      <div className="sign-up-now">
        <div
          className="sign-up-now-heading"
          style={isSellerApp ? { width: '461px' } : {}}
        >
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
              <div ref={mobileInputRef} className="input-container">
                <ZoHubInputText
                  title={'Mobile Number / Email Id'}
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

                      setErrorMessage('');
                      setLoginVal(value);
                    },
                    maxLength: !isEmail
                      ? digitCounts[selectedCountry?.code]
                      : undefined,
                  }}
                />
                {errorMessage && (
                  <span className="error-message font-12-regular-red">
                    <img
                      src={SVGS.InputInfoError}
                      alt=""
                      width={16}
                      height={16}
                    />
                    {errorMessage}
                  </span>
                )}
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
          {!showOtpInput &&
            (isSellerApp ? (
              <ZoButton
                onClick={onGenerateOtp}
                isLoading={sendOTPAPIResponse?.isLoading}
                label={'Continue'}
                className="sign-up-now-btn primary-font-semibold"
                disabled={
                  isEmail
                    ? isEmpty(loginVal)
                    : isEmpty(loginVal) && loginVal?.length !== 10
                }
                style={{ width: '100%' }}
              />
            ) : (
              <CommonButton
                onPress={onGenerateOtp}
                loading={sendOTPAPIResponse?.isLoading}
                text="Continue"
                style={{
                  border: '0px',
                  fontFamily: 'Segoe-UI-SemiBold',
                }}
                buttonStyle="sign-up-now-btn font-semibold"
                disabled={
                  isEmail
                    ? isEmpty(loginVal)
                    : isEmpty(loginVal) && loginVal?.length !== 10
                }
                spinnerColor="white"
              />
            ))}
          {showOtpInput && (
            <>
              <div className="otp-input-container">
                <div className="otp-input">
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
                      sendOTPAPIResponse?.data?.mobile?.otp ||
                      sendOTPAPIResponse?.data?.email?.otp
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
                      <img
                        src={SVGS.InputInfoError}
                        alt=""
                        width={16}
                        height={16}
                      />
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
                  <Button
                    onClick={resendOTPInput}
                    disabled={!resendEnabled}
                    className="resend-otp-btn font-semibold"
                    style={{
                      textTransform: 'none',
                    }}
                  >
                    <span className="font-semibold">Resend OTP</span>
                  </Button>
                </div>
              </div>
              {isSellerApp ? (
                <ZoButton
                  onClick={onVerifyOtp}
                  isLoading={verifyOTPApiRes?.isLoading || areApisLoading}
                  label={'Verify OTP'}
                  className="sign-up-now-btn primary-font-semibold"
                  disabled={isEmpty(otpToLogin)}
                  style={{
                    width: '100%',
                  }}
                />
              ) : (
                <CommonButton
                  onPress={onVerifyOtp}
                  loading={verifyOTPApiRes?.isLoading}
                  text={'Verify OTP'}
                  style={{ border: '0px', fontFamily: 'Segoe-UI-SemiBold' }}
                  buttonStyle="sign-up-now-btn font-semibold"
                  spinnerColor="white"
                  disabled={isEmpty(otpToLogin) || verifyOTPApiRes?.isLoading}
                />
              )}
            </>
          )}
          {showOtpInput &&
            sendOTPAPIResponse?.data?.message &&
            sendOTPAPIResponse?.data?.message !==
              'We already found an account with the Mobile/email' &&
            sendOTPAPIResponse?.data?.message !==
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
