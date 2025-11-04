import React, { useState } from 'react';
import { SignUpNow } from '@zonofi/auth';
import './login-screen.scss';
import { useLoginScreen } from './hooks/use-login-screen';

const LoginScreen: React.FC = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const {
    areApisLoading,
    emailOtp,
    mobileOtp,
    onVerifyOtp,
    resendOTPApiRes,
    resendOTPApiReq,
    sendOTPApiRes,
    sendOTPApiReq,
    verifyOTPApiRes,
    verifyOTPApiReq,
  } = useLoginScreen();

  return (
    <div
      className="sign-up"
      style={{
        justifyContent: 'center',
        flex: 1,
      }}
    >
      <img
        src={`https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/signup-bg.svg`}
        alt=""
        className="sign-up-background"
        onLoad={() => setImageLoaded(true)}
      />
      {imageLoaded && (
        <SignUpNow
          areApisLoading={areApisLoading}
          emailOtp={emailOtp}
          isSellerApp={true}
          mobileOtp={mobileOtp}
          onVerifyOtpSuccess={onVerifyOtp}
          resendOTPApiRes={resendOTPApiRes}
          resendOTPApiReq={resendOTPApiReq}
          sendOTPAPI={sendOTPApiReq}
          sendOTPAPIResponse={sendOTPApiRes}
          verifyOTPApiRes={verifyOTPApiRes}
          verifyOTPApiReq={verifyOTPApiReq}
        />
      )}
    </div>
  );
};

export { LoginScreen };
