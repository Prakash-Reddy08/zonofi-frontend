import {
  PNGS,
  SplashScreen,
  SplashScreenPhone,
} from '@zonofi/gandalf-components';
import React, { useMemo, useState } from 'react';
import './signup-splash-screen.scss';
import { useLocation, useNavigate } from 'react-router-dom';
import { SIGNUP_ROUTES } from '@zonofi/gandalf-utilities';
import { SellerDetails } from '@zonofi/zo-types';

const SPLASH_SCREENS: {
  description: JSX.Element;
  heading: JSX.Element;
  imageUrl: string;
}[] = [
  {
    description: (
      <span className="splash-screen-footer-text-description primary-font-regular">
        Delivered directly through GenAI on WhatsApp{' '}
        <span className="line-break">
          <br />
        </span>{' '}
        for instant, personalised engagement.
      </span>
    ),
    heading: (
      <span className="splash-screen-footer-text-heading primary-font-bold">
        Achieve a 5–15% increase in{' '}
        <span className="line-break">
          <br />
        </span>{' '}
        attributable sales acceleration
      </span>
    ),
    imageUrl: PNGS.Splash1,
  },
  {
    description: (
      <span className="splash-screen-footer-text-description primary-font-regular">
        Using differentiated channel communication
      </span>
    ),
    heading: (
      <span className="splash-screen-footer-text-heading primary-font-bold">
        Increase reach to 1.5x - 2x{' '}
        <span className="line-break">
          <br />
        </span>{' '}
        customers with same salesforce
      </span>
    ),
    imageUrl: PNGS.Splash2,
  },
  {
    description: (
      <span className="splash-screen-footer-text-description primary-font-regular">
        Send bulk messages, use GenAI bot to{' '}
        <span className="line-break">
          <br />
        </span>{' '}
        respond on price, availability, scheme etc.
      </span>
    ),
    heading: (
      <span className="splash-screen-footer-text-heading primary-font-bold">
        Enable two-way{' '}
        <span className="line-break">
          <br />
        </span>{' '}
        conversation to collect 24X7 orders
      </span>
    ),
    imageUrl: PNGS.Splash3,
  },
  {
    description: (
      <span className="splash-screen-footer-text-description primary-font-regular">
        One Click sync with Tally/ ERPs to WhatsApp
      </span>
    ),
    heading: (
      <span className="splash-screen-footer-text-heading primary-font-bold">
        Send automated info on{' '}
        <span className="line-break">
          <br />
        </span>{' '}
        orders, invoices, payments, ledger
      </span>
    ),
    imageUrl: PNGS.Splash4,
  },
  {
    description: (
      <span className="splash-screen-footer-text-description primary-font-regular">
        For Zero Leakage schemes & targeted messaging
      </span>
    ),
    heading: (
      <span className="splash-screen-footer-text-heading primary-font-bold">
        Use Secondary{' '}
        <span className="line-break">
          <br />
        </span>{' '}
        Sales Data on WhatsApp
      </span>
    ),
    imageUrl: PNGS.Splash5,
  },
];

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
  const navigate = useNavigate();
  const [screenNumber, setScreenNumber] = useState<number>(0);
  const splashScreen = SPLASH_SCREENS[screenNumber];
  const path = location.pathname;
  const searchParams = new URLSearchParams(location.search);

  const utmSource = searchParams.get('utm_source');
  const utmMedium = searchParams.get('utm_medium');
  const utmCampaign = searchParams.get('utm_campaign');
  const utmTerm = searchParams.get('utm_term');
  const utmId = searchParams.get('utm_id');
  const utmContent = searchParams.get('utm_content');
  const fcId = searchParams.get('fcid');
  const gcId = searchParams.get('gcid');
  const utmCampaignIdRes = searchParams.get('campaign_id');
  const adId = searchParams.get('ad_id');
  const stepFromPath = useMemo(() => path.split('/').pop(), [path]);
  const utmTerm = searchParams.get('utm_term');
  const utmId = searchParams.get('utm_id');
  const utmContent = searchParams.get('utm_content');

  React.useEffect(() => {
    setSellerDetails((prev) => {
      return {
        ...prev,
        utmSource: utmSource || '',
        utmMedium: utmMedium || '',
        utmCampaign: utmCampaign || '',
        utmCampaignId: utmCampaignIdRes || '',
        x_fclid: fcId || '',
        x_gclid: gcId || '',
        utmTerm: utmTerm || '',
        utmId: utmId || '',
        x_ad_id: adId || '',
        utmContent: utmContent || '',
      };
    });
  }, []);

  const goBack = () => {
    screenNumber === 0
      ? navigate(SIGNUP_ROUTES.SIGNUP.path)
      : setScreenNumber((prev) => prev - 1);
  };

  const goNext = () => {
    screenNumber !== 4 && setScreenNumber((prev) => prev + 1);
  };

  const goToNextScreen = () => {
    screenNumber === 4
      ? navigate(SIGNUP_ROUTES.SIGNUP.path)
      : setScreenNumber((prev) => prev + 1);
  };

  const goToPreviousScreen = () => {
    screenNumber !== 0 && setScreenNumber((prev) => prev - 1);
  };

  return (
    <div className="signup-splash-screen">
      {stepFromPath === 'get-started' ? (
        <SplashScreenPhone
          description={splashScreen.description}
          goBack={goToPreviousScreen}
          goToNextScreen={goNext}
          heading={splashScreen.heading}
          imageUrl={splashScreen.imageUrl}
          onUpdateValue={onUpdateValue}
          primaryBtnText={screenNumber === 4 ? 'Signup' : 'Next'}
          screenNumber={screenNumber}
          secondaryBtnText={screenNumber === 0 ? 'Skip' : 'Back'}
          sellerDetails={sellerDetails}
        />
      ) : (
        <SplashScreen
          description={splashScreen.description}
          goBack={goBack}
          goToNextScreen={goToNextScreen}
          heading={splashScreen.heading}
          imageUrl={splashScreen.imageUrl}
          primaryBtnText={screenNumber === 4 ? 'Signup' : 'Next'}
          screenNumber={screenNumber}
          secondaryBtnText={screenNumber === 0 ? 'Skip' : 'Back'}
        />
      )}
    </div>
  );
};
