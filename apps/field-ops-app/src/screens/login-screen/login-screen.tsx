import React, { useState } from 'react';
import { SignUpNow } from '@zonofi/auth';
import './login-screen.scss';
import { CountryObject } from '@zonofi/i18n';
import {
  useResendOTPMutation,
  useSendOTPMutation,
  useVerifyOTPMutation,
} from '@zonofi/zono-money-store';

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
  const [sellerDetails, setSellerDetails] = useState<SellerDetails>({
    phoneNumber: '',
    gstin: '',
    tradeName: '',
    companyName: '',
    address: '',
    city: '',
    state: '',
    pinCode: '',
    contactName: '',
    emailId: '',
    gstValidTill: '',
    planCode: '',
    isEmail: false,
    selectedPlan: '',
    utmSource: '',
    utmCampaign: '',
    utmCampaignId: '',
    x_ad_id: '',
    x_fclid: '',
    x_gclid: '',
    utmMedium: '',
    utmContent: '',
    utmId: '',
    utmTerm: '',
    referenceLink: '',
    dial_code: '+91',
    selectedCountry: {
      name: 'India',
      flag: '🇮🇳',
      code: 'IN',
      dial_code: '+91',
      currency_code: 'INR',
      time_zones: ['Asia/Kolkata'],
    },
  });

  // const { onUpdateValue, sellerDetails } = useLoginScreen();

  const [sendOTPAPI, sendOTPAPIResponse] = useSendOTPMutation();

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
          isWorkspaceApiLoading={false}
          onUpdateValue={() => {}}
          sellerDetails={sellerDetails}
          onOtpVerified={() => {}}
          useResendOTPMutation={useResendOTPMutation}
          useSendOTPMutation={useSendOTPMutation}
          useVerifyOTPMutation={useVerifyOTPMutation}
          sendOTPAPI={sendOTPAPI}
          sendOTPAPIResponse={sendOTPAPIResponse}
        />
      )}
    </div>
  );
};

export { LoginSignupScreen };
