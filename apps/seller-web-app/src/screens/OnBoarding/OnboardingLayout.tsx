import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { OnBoarding } from '@zonofi/seller-components';

export const OnBoardingLayout = () => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      <OnBoarding />
    </LinearGradient>
  );
};
