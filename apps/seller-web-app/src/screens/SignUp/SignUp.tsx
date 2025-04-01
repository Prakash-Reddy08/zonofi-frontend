import React from 'react';
import './SignUp.scss';
import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';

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
      <div></div>
    </div>
  );
};
