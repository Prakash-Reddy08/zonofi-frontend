import React from 'react';
import './sign-up-container.scss';
import { SVGS } from '../assets';
import { useNavigate, useLocation } from 'react-router-dom';
export const SignUpContainer: React.FC<any> = ({
  children,
  customClass,
  otpScreen = false,
  setShowOtpInput,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isLoginScreen = location.pathname === '/login';
  return (
    <div className={`sign-up-container primary-font-regular ${customClass}`}>
      <img src={SVGS.ZotokLogo} className="sign-up-container-img" />
      {children}
      

      {otpScreen && (
        <div className="sign-up-container-terms-body">
          {isLoginScreen ? (
            <span
              onClick={() => {
                setShowOtpInput(false);
                navigate('/signup');
              }}
              className="sign-up-container-terms seller-font-size-regular"
            >
              Don't have an account yet!
              <a target="_blank" style={{ textDecoration: 'underline', marginLeft: '4px', cursor: 'pointer' }}>
                Sign up now
              </a>
            </span>
          ) : (
            <span className="sign-up-container-terms seller-font-size-regular">
              By proceeding, you agree to the{' '}
              <a href="https://www.zotok.ai/termsandconditions" target="_blank">
                Terms and Conditions
              </a>
              <br />
              and{' '}
              <a href="https://www.zotok.ai/termsandconditions" target="_blank">
                Privacy Policy
              </a>
            </span>
          )}
        </div>
      )}
    </div>
  );
};
