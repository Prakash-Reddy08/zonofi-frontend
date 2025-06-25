import { useState } from 'react';
import { PNGS } from '../assets';
import { useNavigate } from 'react-router-dom';
import { SIGNUP_ROUTES } from '../navigation';

export const useSplashScreen = () => {
  const navigate = useNavigate();
  const [screenNumber, setScreenNumber] = useState<number>(0);
  const splashScreens: {
    description: string;
    goBack: () => void;
    goToNextScreen: () => void;
    heading: string;
    imageUrl: string;
    primaryBtnText: string;
    screenNumber: number;
    secondaryBtnText: string;
  }[] = [
    {
      description: 'Delivered directly through GenAI on WhatsApp',
      goBack: () => {
        navigate(SIGNUP_ROUTES.SIGNUP.path);
      },
      goToNextScreen: () => {
        setScreenNumber(1);
      },
      heading: '5-15% Attributable sales acceleration',
      imageUrl: PNGS.Splash1,
      primaryBtnText: 'Next',
      screenNumber: 1,
      secondaryBtnText: 'Skip',
    },
    {
      description: 'Using differentiated channel communication',
      goBack: () => {
        setScreenNumber(0);
      },
      goToNextScreen: () => {
        setScreenNumber(2);
      },
      heading:
        'Increase reach to 1.5x - 2x <br /> customers with same salesforce',
      imageUrl: PNGS.Splash2,
      primaryBtnText: 'Next',
      screenNumber: 2,
      secondaryBtnText: 'Back',
    },
    {
      description:
        'Send bulk messages, use GenAI bot to <br /> respond on price, availability, scheme etc.',
      goBack: () => {
        setScreenNumber(1);
      },
      goToNextScreen: () => {
        setScreenNumber(3);
      },
      heading: 'Enable two-way <br /> conversation to collect 24X7 orders',
      imageUrl: PNGS.Splash3,
      primaryBtnText: 'Next',
      screenNumber: 3,
      secondaryBtnText: 'Back',
    },
    {
      description: 'One Click  sync with Tally/ ERPs to WhatsApp',
      goBack: () => {
        setScreenNumber(2);
      },
      goToNextScreen: () => {
        setScreenNumber(4);
      },
      heading:
        'Send automated info on <br /> orders, invoices, payments, ledger',
      imageUrl: PNGS.Splash4,
      primaryBtnText: 'Next',
      screenNumber: 4,
      secondaryBtnText: 'Back',
    },
    {
      description: 'For Zero Leakage schemes & targeted messaging',
      goBack: () => {
        setScreenNumber(3);
      },
      goToNextScreen: () => {
        navigate(SIGNUP_ROUTES.SIGNUP.path);
      },
      heading: 'Use Secondary <br /> Sales Data on WhatsApp',
      imageUrl: PNGS.Splash5,
      primaryBtnText: 'Sign Up',
      screenNumber: 5,
      secondaryBtnText: 'Back',
    },
  ];
  return {
    screenNumber,
    splashScreens,
  };
};
