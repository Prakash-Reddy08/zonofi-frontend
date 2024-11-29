import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.scss";
import { ZO_SYNC_PNGS } from "../../assets/png";
import { ZO_SYNC_JPGS } from "../../assets/jpg";

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [inputValue, setInputValue] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [otpStep, setOtpStep] = useState<boolean>(false);
  const [otp, setOtp] = useState<string>("");
  const [otpError, setOtpError] = useState<string>("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setInputValue(e.target.value);
    setError("");
  };

  const handleGenerateOtp = (): void => {
    if (!inputValue) {
      setError("Please enter a mobile number or email ID.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/;

    if (!emailRegex.test(inputValue) && !phoneRegex.test(inputValue)) {
      setError("Please enter a valid email or 10-digit mobile number.");
      return;
    }
    setOtpStep(true);
  };

  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setOtp(e.target.value);
    setOtpError("");
  };

  const handleVerifyAndLogin = (): void => {
    if (!otp || otp.length !== 4 || isNaN(Number(otp))) {
      setOtpError("Please enter a valid 4-digit OTP.");
      return;
    }
    navigate("/syncfile");
  };

  return (
    <div className="loginpage_sec">
      <div className="login_left">
        <div className="banner_sec">
          <img src={ZO_SYNC_JPGS.LoginBanner} alt="Banner" />
          <h3>Distributor Order Sets</h3>
          <p>
            ZöTok can do wonders to help your distributors to collect orders
            from retailers through Whatsapp. Retailers can stay on Whatsapp for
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
              <span style={{ color: "#ff0000" }}>*</span>
            </label>
            <input
              type="text"
              placeholder="Enter mobile / Email Id"
              value={inputValue}
              onChange={handleInputChange}
              disabled={otpStep}
            />
            {error && <p className="error">{error}</p>}

            <div className="inputbtntext">
              <i>i</i>A 4-digit code will be sent
            </div>
          </div>

          {!otpStep && (
            <button onClick={handleGenerateOtp}>Generate OTP</button>
          )}

          {otpStep && (
            <div className="otpContainer">
              <label>
                Enter OTP<span style={{ color: "#ff0000" }}>*</span>
              </label>
              <input
                type="text"
                placeholder="Enter 4-digit OTP"
                value={otp}
                onChange={handleOtpChange}
              />
              {otpError && <p className="error">{otpError}</p>}
              <button onClick={handleVerifyAndLogin}>Verify and Login</button>
            </div>
          )}

          <div className="policy_sec">
            <p>
              <a href="#">Privacy Policy</a> and{" "}
              <a href="#">Terms & Conditions</a>
            </p>
            <p className="poweredby">
              <span>Powered by</span>
              <a href="/">
                <img width={80} src={ZO_SYNC_PNGS.ZotokLogo} alt="Zotok Logo" />
                {/* <img src={ZO_SYNC_PNGS.FooterImg} /> */}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};