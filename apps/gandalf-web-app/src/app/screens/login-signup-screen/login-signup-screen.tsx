import React from 'react';
import { SignUpContainer } from '@zonofi/gandalf-components';
const LoginSignupScreen: React.FC = () => {
  return (
    <div
      className="sign-up"
      style={{
        flex: 1,
      }}
    >
      <img
        // src={SHARED_SVGS.SignUpBg}
        alt=""
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: -1,
        }}
      />
       <SignUpContainer
      setErrorMessage={()=>{}}
      setInputErrors={()=>{}}
      setShowOtpInput={()=>{}}
      otpScreen={true}
    >
    </SignUpContainer>
    </div>
  );
};

export { LoginSignupScreen };
