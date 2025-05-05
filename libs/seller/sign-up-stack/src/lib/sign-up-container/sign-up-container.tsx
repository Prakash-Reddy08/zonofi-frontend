import React from 'react';
import './sign-up-container.scss';
import { SVGS } from '../assets';

export const SignUpContainer: React.FC<any> = ({
  children,
  customClass,
  otpScreen = false,
}) => {
  return (
    <div className={`sign-up-container primary-font-regular ${customClass}`}>
      <img src={SVGS.ZotokLogo} className="sign-up-container-img" />
      {children}
      {otpScreen && (
        <div className="sign-up-container-terms-body">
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
        </div>
      )}
    </div>
  );
};
