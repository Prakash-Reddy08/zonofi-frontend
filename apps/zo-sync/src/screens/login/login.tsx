import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './login.scss';
import { ZO_SYNC_PNGS } from '../../assets/png';
import { ZO_SYNC_JPGS } from '../../assets/jpg';
import { useSendOTPMutation, useVerifyOTPMutation } from '@zonofi/sync-store';
import _ from 'lodash';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [otpStep, setOtpStep] = useState<boolean>(false);
  const [value, setValue] = useState('');
  const [isMobile, setIsMobile] = useState(!_.isNaN(Number(value[0])));
  const [otp, setOtp] = useState<string>('');
  const [otpError, setOtpError] = useState<string>('');
  const [post, response] = useSendOTPMutation();
  const [verifyOtp, verifyOtpResponse] = useVerifyOTPMutation();

  const [channel, setChannel] = useState<string>('');
  const onSubmit = () => {
    isMobile
      ? post({ authChannel: 'mobile', mobile: `091${value}` })
      : post({ authChannel: 'email', email: value });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setInputValue(e.target.value);
    setError('');
  };

  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setOtp(e.target.value);
    setOtpError('');
  };

  const handleVerifyAndLogin = async () => {
    if (!otp || otp.length !== 4 || isNaN(Number(otp))) {
      setOtpError('Please enter a valid 4-digit OTP.');
      return;
    }

    const mfaStatus = false;
    const payload = {
      otp: otp,
    };

    if (isMobile) {
      verifyOtp({
        ...payload,
        authChannel: 'mobile',
        mobile: `091${inputValue}`,
      });
    } else {
      verifyOtp({
        ...payload,
        authChannel: 'email',
        email: inputValue,
      });
    }

    // try {
    //   if (channel === "mobile") {
    //     await verifyOtp({
    //       ...payload,
    //       mobile: inputValue,
    //     }).unwrap();
    //   } else {
    //     await verifyOtp({
    //       ...payload,
    //       email: inputValue,
    //     }).unwrap();
    //   }
    //   // If OTP is successfully verified, you can navigate to another page or update state here
    //   // navigate("/syncfile"); // Example
    // } catch (err: any) {
    //   setOtpError(
    //     err?.data?.message || "Failed to verify OTP. Please try again."
    //   );
    // }
  };

  useEffect(() => {
    setIsMobile(!_.isNaN(Number(inputValue[0])));
    setValue(inputValue);
  }, [inputValue]);

  useEffect(() => {
    if (response?.isSuccess) {
      setOtpStep(true);
    }
  }, [response]);

  useEffect(() => {
    if (verifyOtpResponse?.isSuccess && verifyOtpResponse?.data?.isOtpValid) {
      navigate('/syncfile');
    }
  }, [verifyOtpResponse]);

  return (
    <div className="loginpage_sec">
      <div className="login_left">
        <div className="banner_sec">
          <img src={ZO_SYNC_JPGS.LoginBanner} alt="Banner" />
          <h3>Distributor Order Sets</h3>
          <p>
            ZöTok can do wonders to help your distributors collect orders from
            retailers through Whatsapp. Retailers can stay on Whatsapp for
            ordering, invoices, payments, etc., while distributors use the ZöTok
            app.
          </p>
        </div>
      </div>
      <div className="login_right">
        <div className="login_control">
          <div className="logo">
            <a href="/">
              <img src={ZO_SYNC_PNGS.ZotokLogo} alt="Zotok Logo" />
            </a>
          </div>
          <h2>Welcome to ZöTok!</h2>
          <div className="content">
            Transforming Conversations into Commerce! Let's get started!
          </div>

          <div className="inputContainer">
            <label>
              Mobile Number / Email Id
              <span style={{ color: '#ff0000' }}>*</span>
            </label>
            <input
              type="text"
              placeholder="Enter mobile / Email Id"
              value={inputValue}
              onChange={handleInputChange}
              disabled={otpStep || response.isLoading}
            />
            {error && <p className="error">{error}</p>}

            <div className="inputbtntext">
              <i>i</i>A 4-digit code will be sent
            </div>
          </div>

          {!otpStep && (
            <button onClick={onSubmit} disabled={response.isLoading}>
              {response.isLoading ? 'Sending...' : 'Generate OTP'}
            </button>
          )}

          {otpStep && (
            <div className="otpContainer">
              <label>
                Enter OTP<span style={{ color: '#ff0000' }}>*</span>
              </label>
              <input
                type="text"
                placeholder="Enter 4-digit OTP"
                value={otp}
                onChange={handleOtpChange}
              />
              {otpError && <p className="error">{otpError}</p>}
              <button
                onClick={handleVerifyAndLogin}
                disabled={verifyOtpResponse.isLoading}
              >
                {verifyOtpResponse.isLoading
                  ? 'Verifying...'
                  : 'Verify and Login'}
              </button>
            </div>
          )}

          <div className="policy_sec">
            <p>
              <a href="#">Privacy Policy</a> and{' '}
              <a href="#">Terms & Conditions</a>
            </p>
            <p className="poweredby">
              <span>Powered by</span>
              <a href="/">
                <img width={80} src={ZO_SYNC_PNGS.ZotokLogo} alt="Zotok Logo" />
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
