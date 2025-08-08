import { SplashScreenTest } from '@zonofi/gandalf-components';
import React from 'react';
import './signup-splash-screen.scss';
import { useLocation } from 'react-router-dom';
import { SellerDetails } from '@zonofi/zo-types';

interface SignupSplashScreenProps {
  onUpdateValue?: (key: string, value: string | boolean) => void;
  sellerDetails?: SellerDetails;
  setSellerDetails?: React.Dispatch<React.SetStateAction<SellerDetails>>;
}

export const SignupSplashScreen: React.FC<SignupSplashScreenProps> = ({
  onUpdateValue,
  sellerDetails,
  setSellerDetails,
}) => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const utmSource = searchParams.get('utm_source');
  const utmMedium = searchParams.get('utm_medium');
  const utmCampaign = searchParams.get('utm_campaign');

  React.useEffect(() => {
    setSellerDetails((prev) => {
      return {
        ...prev,
        utmSource: utmSource || '',
        utmMedium: utmMedium || '',
        utmCampaign: utmCampaign || '',
      };
    });
  }, []);

  return (
    <div className="signup-splash-screen">
      <SplashScreenTest onUpdateValue={onUpdateValue} />
    </div>
  );
};
