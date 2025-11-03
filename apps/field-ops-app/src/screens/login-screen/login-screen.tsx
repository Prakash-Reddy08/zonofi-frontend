import React, { useState } from 'react';
import { SignUpNow } from '@zonofi/auth';
import './login-screen.scss';
import { CountryObject } from '@zonofi/i18n';
import { useLoginScreen } from './hooks/use-login-screen';

export interface SellerDetails {
  isEmail: boolean;
  phoneNumber: string;
  gstin: string;
  tradeName: string;
  companyName: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  contactName: string;
  emailId: string;
  gstValidTill: string;
  planCode: string;
  selectedPlan: string;
  utmSource: string;
  utmCampaignId: string;
  x_ad_id: string;
  x_fclid: string;
  x_gclid: string;
  utmCampaign: string;
  utmMedium: string;
  utmContent: string;
  utmId: string;
  utmTerm: string;
  referenceLink: string;
  dial_code?: string;
  selectedCountry?: CountryObject;
}

const LoginSignupScreen: React.FC = () => {
  const [imageLoaded, setImageLoaded] = useState(false);

  const {
    emailOtp,
    dispatchAuthenticate,
    dispatchGuestUser,
    dispatchUserRoles,
    mobileOtp,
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
      {/* {!imageLoaded && <LoadingScreen />} */}
      <img
        src={`https://zono-digital-qa-media-public.s3.ap-south-1.amazonaws.com/seller-web-app-images/signup-bg.svg`}
        alt=""
        className="sign-up-background"
        onLoad={() => setImageLoaded(true)}
      />
      {imageLoaded && (
        <SignUpNow
          emailOtp={emailOtp}
          dispatchAuthenticate={dispatchAuthenticate}
          dispatchGuestUser={dispatchGuestUser}
          dispatchUserRoles={dispatchUserRoles}
          mobileOtp={mobileOtp}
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

export { LoginSignupScreen };
