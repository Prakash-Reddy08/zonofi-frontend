import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import BackButton from '../back-button/back-button';
import Header from '../header/header';
import { colors } from '../colors/colors';
import _ from 'lodash';
import { isWeb } from '@zonofi/helpers';
import { StyleProp, View, ViewStyle, Text, StyleSheet } from 'react-native';
import { fontConfig } from '../fonts/fonts';

/* eslint-disable-next-line */
export interface LinearBackgroundWrapperProps {
  children: React.ReactChild | React.ReactChild[];
  headerShown?: boolean;
  allowBack?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const LinearBackgroundWrapper: React.FC<
  LinearBackgroundWrapperProps
> = ({
  children,
  headerShown = true,
  allowBack = true,
  style,
}) => {
  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={style ? style : { alignItems: 'center', height: hp(100) }}
    >
      {isWeb() &&
        !_.isUndefined(headerShown) &&
        headerShown &&
        (!_.isUndefined(allowBack) && allowBack ? (
          <Header headerLeft={<BackButton />} />
        ) : (
          <Header />
        ))}
      {children}
    </LinearGradient>
  );
};

