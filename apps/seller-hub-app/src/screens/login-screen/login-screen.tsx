import React, { useState } from 'react';
import { SignUpNow, useLoginScreen } from '@zonofi/seller-hub';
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
      {!imageLoaded && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: '#f0f0f0',
            zIndex: 1,
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              border: '4px solid #f3f3f3',
              borderTop: '4px solid #3498db',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
            }}
          />
        </div>
      )}
      <img
        src={`https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/signup-bg.svg`}
        alt=""
        className="sign-up-background"
        onLoad={() => setImageLoaded(true)}
      />
      <SignUpNow
        isWorkspaceApiLoading={false}
        onUpdateValue={onUpdateValue}
        sellerDetails={sellerDetails}
        onOtpVerified={() => {
          console.log('i am rendering otp verified');
        }}
      />
    </div>
  );
};

export { LoginSignupScreen };
