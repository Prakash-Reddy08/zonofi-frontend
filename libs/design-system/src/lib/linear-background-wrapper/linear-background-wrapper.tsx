import React from 'react';

import LinearGradient from 'react-native-linear-gradient';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors } from '../colors/colors';

/* eslint-disable-next-line */
export interface LinearBackgroundWrapperProps {
  children: React.ReactChild | React.ReactChild[];
}

export const LinearBackgroundWrapper: React.FC<
  LinearBackgroundWrapperProps
> = ({ children }) => {
  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ alignItems: 'center', height: hp(100) }}
    >
      {children}
    </LinearGradient>
  );
};
