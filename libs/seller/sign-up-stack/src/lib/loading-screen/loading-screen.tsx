import React from 'react';
import { SignUpContainer } from '../sign-up-container/sign-up-container';
import { PNGS } from '../assets';
import './loading-screen.scss';
export const LoadingScreen = () => {
  return (
    <SignUpContainer>
      <div className="loading-container">
        <img src={PNGS.Loader} alt="loading" height={'120px'} width={'120px'} />
      </div>
    </SignUpContainer>
  );
};
