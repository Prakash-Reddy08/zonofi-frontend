import React, { useState } from 'react';
import { LoadingScreen, SignUpNow, useLoginScreen } from '@zonofi/seller-hub';
import './login-screen.scss';

const LoginSignupScreen: React.FC = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const { onUpdateValue, sellerDetails } = useLoginScreen();

  return (
    <div
      className="sign-up"
      style={{
        justifyContent: 'center',
        flex: 1,
      }}
    >
      {!imageLoaded && <LoadingScreen />}
      <img
        src={`https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/signup-bg.svg`}
        alt=""
        className="sign-up-background"
        onLoad={() => setImageLoaded(true)}
      />
      {imageLoaded && (
        <SignUpNow
          isWorkspaceApiLoading={false}
          onUpdateValue={onUpdateValue}
          sellerDetails={sellerDetails}
          onOtpVerified={() => {
            console.log('i am rendering otp verified');
          }}
        />
      )}
    </div>
  );
};

export { LoginSignupScreen };
