import React from 'react';
import './error-screen.scss';
import { SignUpContainer } from '../sign-up-container/sign-up-container';
// import { SHARED_PNGS } from '@zonofi/shared';

export const ErrorScreen: React.FC = () => {
  return (
    <SignUpContainer>
      <div className="error-screen">
        {/* <img src={SHARED_PNGS.InvalidFile} alt="" /> */}
        <span className="error-screen-text primary-font-semibold">
          Something Went Wrong
        </span>
      </div>
    </SignUpContainer>
  );
};
