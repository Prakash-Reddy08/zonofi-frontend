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
  description: string;
  heading: string;
  imageUrl: string;
}[] = [
  {
    description:
      'Delivered directly through GenAI on WhatsApp <br /> for instant, personalised engagement.',
    heading:
      'Achieve a 5–15% increase in <br /> attributable sales acceleration',
    imageUrl: PNGS.Splash1,
  },
  {
    description: 'Using differentiated channel communication',
    heading:
      'Increase reach to 1.5x - 2x <br /> customers with same salesforce',
    imageUrl: PNGS.Splash2,
  },
  {
    description:
      'Send bulk messages, use GenAI bot to <br /> respond on price, availability, scheme etc.',
    heading: 'Enable two-way <br /> conversation to collect 24X7 orders',
    imageUrl: PNGS.Splash3,
  },
  {
    description: 'One Click  sync with Tally/ ERPs to WhatsApp',
    heading: 'Send automated info on <br /> orders, invoices, payments, ledger',
    imageUrl: PNGS.Splash4,
  },
  {
    description: 'For Zero Leakage schemes & targeted messaging',
    heading: 'Use Secondary <br /> Sales Data on WhatsApp',
    imageUrl: PNGS.Splash5,
  },
];

interface SignupSplashScreenProps {
  onUpdateValue?: (key: string, value: string | boolean) => void;
  sellerDetails?: SellerDetails;
}

export const SignupSplashScreen: React.FC<SignupSplashScreenProps> = ({
  onUpdateValue,
  sellerDetails,
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [screenNumber, setScreenNumber] = useState<number>(0);
  const splashScreen = SPLASH_SCREENS[screenNumber];
  const path = location.pathname;
  const stepFromPath = useMemo(() => path.split('/').pop(), [path]);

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
      ) : (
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
      )}
    </div>
  );
};
