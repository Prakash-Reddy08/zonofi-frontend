import React from 'react';
import './sign-up-container.scss';
// import { SVGS } from '../assets';
import ZotokLogoComponent from '@zonofi/svg-kit/zotok-logo.svg';
import { useNavigate, useLocation } from 'react-router-dom';
export const SignUpContainer: React.FC<any> = ({
  children,
  customClass,
  otpScreen = false,
  setShowOtpInput,
  setErrorMessage,
  setInputErrors,
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isLoginScreen = location.pathname === '/login';
  return (
    <div className={`sign-up-container primary-font-regular ${customClass}`}>
      {/* <ZotokLogoComponent className="sign-up-container-img" /> */}
      {children}

      {otpScreen && (
        <div className="sign-up-container-terms-body">
          {isLoginScreen ? (
            <span
              onClick={() => {
                setErrorMessage && setErrorMessage('');
                setInputErrors &&
                  setInputErrors({
                    isError: false,
                    errorMsg: '',
                  });
                setShowOtpInput(false);
                navigate('/signup');
              }}
              className="sign-up-container-terms seller-font-size-regular"
            >
              Don't have an account yet!
              <a
                target="_blank"
                style={{
                  textDecoration: 'underline',
                  marginLeft: '4px',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Signup now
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
