import {
  ButtonVariants,
  colors,
  fontConfig,
  Button,
  SVGS,
  GradientText,
  SwiperComponent,
} from '@zonofi/design-system';
import {
  InputKeyboardType,
  mobileNumberValidate,
  Strings,
  valueRequired,
} from '@zonofi/helpers';
import React, { useEffect, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import { View, Text, StyleSheet, Platform } from 'react-native';
import { Checkbox } from 'react-native-paper';
import { Linking } from 'react-native';
import { useSelector, useStore } from 'react-redux';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface OnboardingSlideViewProps {
  svgComponent: JSX.Element;
  headerText: string;
  bodyText: string;
  buttonComponent?: JSX.Element;
  navigateToLoginScreen: ()=>void;
}

export const OnboardingSlideView: React.FC<OnboardingSlideViewProps> = ({
  svgComponent,
  headerText,
  bodyText,
  buttonComponent,
}) => {
  return (
    <View style={styles.container}>
      <View>{svgComponent}</View>
      <View style={styles.alignmentstyle}>
        <View style={styles.headerTextViewStyle}>
          <GradientText
            text={headerText}
            size={32}
          />
          <View style={styles.bodyViewStyle}>
            <Text style={styles.bodyTextStyle}>{bodyText}</Text>
          </View>
        </View>
        {buttonComponent && (
          <View style={styles.buttonTextViewStyle}>{buttonComponent}</View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: hp('100'),
  },
  bodyTextStyle: {
    fontSize: 18,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    color: colors.zonoWhite.opacity90,
    paddingTop: hp('2%'),
  },
  headerTextViewStyle: {
    width: wp('85%'),
    marginLeft: wp('2%'),
  },
  alignmentstyle: {
    alignItems: 'center',
  },
  buttonTextViewStyle: {
    alignItems: 'center',
  },
  bodyViewStyle: {
    width: wp('60%'),
  },
});
