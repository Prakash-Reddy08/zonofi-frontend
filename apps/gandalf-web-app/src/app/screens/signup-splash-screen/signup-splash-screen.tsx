import { SplashScreen } from '@zonofi/gandalf-components';
import { useSplashScreen } from '@zonofi/gandalf-utilities';
import React, { useMemo } from 'react';
import './signup-splash-screen.scss';

export const SignupSplashScreen: React.FC = () => {
  const { screenNumber, splashScreens } = useSplashScreen();

  const currentScreen = useMemo(() => {
    const splashScreen = splashScreens[screenNumber];
    return (
      <SplashScreen
        description={splashScreen.description}
        goBack={splashScreen.goBack}
        goToNextScreen={splashScreen.goToNextScreen}
        heading={splashScreen.heading}
        imageUrl={splashScreen.imageUrl}
        primaryBtnText={splashScreen.primaryBtnText}
        screenNumber={splashScreen.screenNumber}
        secondaryBtnText={splashScreen.secondaryBtnText}
      />
    );
  }, [screenNumber]);
  return <div className="signup-splash-screen">{currentScreen}</div>;
};
