import React from 'react';
import './sign-up-container.scss';
import ZotokLogoComponent from '@zonofi/svg-kit/zotok-logo.svg';
import { LoadingScreen } from '../loading-screen';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';

interface SignUpContainerProps {
  children: React.ReactNode;
  customClass?: string;
  isLoading?: boolean;
  isSellerApp?: boolean;
  otpScreen?: boolean;
}

export const SignUpContainer: React.FC<SignUpContainerProps> = ({
  children,
  customClass,
  isLoading = false,
  isSellerApp = false,
  otpScreen = false,
}) => {
  const signupUrl = getConfigValue('SIGNUP_URL');
  return (
    <div className={`sign-up-container primary-font-regular ${customClass}`}>
      {!isLoading && (
        <img
          src={ZotokLogoComponent}
          className="sign-up-container-img"
          alt="Zotok Logo"
        />
      )}
      {isLoading ? <LoadingScreen /> : children}
      {isSellerApp && !otpScreen && (
        <div className="sign-up-container-terms-body">
          <span
            onClick={() => {
              window.location.href = signupUrl;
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
        </div>
      )}
    </div>
  );
};
