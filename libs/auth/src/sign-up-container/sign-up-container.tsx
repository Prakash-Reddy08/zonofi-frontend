import React from 'react';
import './sign-up-container.scss';
import ZotokLogoComponent from '@zonofi/svg-kit/zotok-logo.svg';
import { LoadingScreen } from '../loading-screen';

interface SignUpContainerProps {
  children: React.ReactNode;
  customClass?: string;
  otpScreen?: boolean;
  setShowOtpInput?: (value: boolean) => void;
  setErrorMessage?: (message: string) => void;
  setInputErrors?: (errors: { isError: boolean; errorMsg: string }) => void;
  setIsLoginScreen?: (val: boolean) => void;
  isLoading?: boolean;
}

export const SignUpContainer: React.FC<SignUpContainerProps> = ({
  children,
  customClass,
  otpScreen = false,
  setShowOtpInput,
  setErrorMessage,
  setInputErrors,
  setIsLoginScreen,
  isLoading = false,
}) => {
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
    </div>
  );
};
