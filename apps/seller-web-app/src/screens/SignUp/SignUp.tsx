import React, { useState } from 'react';
import { SHARED_PNGS } from '@zonofi/shared';
import { SignUpGSTDetails, SignUpNow } from '@zonofi/seller-sign-up-stack';
import { useSignUp } from './use-sign-up';
import './SignUp.scss';

export const SignUp: React.FC = () => {
  const {} = useSignUp();

  const [isOtpVerified, setIsOtpVerified] = useState(false);
  const [gstin, setGstin] = useState('');

  return (
    <div
      className="sign-up"
      style={{
        backgroundImage: `url(${SHARED_PNGS.SignUpBg})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        flex: 1,
      }}
    >
      {!isOtpVerified ? (
        <SignUpNow setIsOtpVerified={setIsOtpVerified} />
      ) : (
        <SignUpGSTDetails gstin={gstin} setGstin={setGstin} />
      )}
    </div>
  );
};
