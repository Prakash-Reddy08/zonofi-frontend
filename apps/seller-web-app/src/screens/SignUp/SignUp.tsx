import React from 'react';
import './SignUp.scss';
import { SHARED_PNGS } from '@zonofi/shared';
import { SignUpNow } from '@zonofi/seller-sign-up-stack';
import './SignUp.scss';

export const SignUp: React.FC = () => {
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
      <SignUpNow />
    </div>
  );
};
