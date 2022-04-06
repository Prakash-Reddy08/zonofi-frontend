import {
  ButtonVariants,
  colors,
  fontConfig,
  Button,
  SVGS,
  GradientText,
} from '@zonofi/design-system';
import {
  Strings,
} from '@zonofi/helpers';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, } from 'react-native';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface OnboardingSlideViewProps {
  svgComponent: JSX.Element;
  headerText: string;
  bodyText: string;
  showButton: boolean;
  navigateToLoginScreen: () => void;
}

export const OnboardingSlideView: React.FC<OnboardingSlideViewProps> = ({
  svgComponent,
  headerText,
  bodyText,
  showButton,
  navigateToLoginScreen,
}) => {
  return (
    <View style={styles.container}>
      <View>{svgComponent}</View>
      <View style={styles.alignmentstyle}>
        <View style={styles.headerTextViewStyle}>
          <GradientText text={headerText} size={32} />
          <View style={styles.bodyViewStyle}>
            <Text style={styles.bodyTextStyle}>{bodyText}</Text>
          </View>
        </View>
        {showButton && (
          <View style={styles.buttonTextViewStyle}>
            <Button
              text={Strings.GET_STARTED}
              variant={ButtonVariants.gradient_filled_action}
              gradientColors={[
                colors.teritiaryButtonBackgroundColor.firstcolor,
                colors.teritiaryButtonBackgroundColor.secondcolor,
              ]}
              onPress={navigateToLoginScreen}
              style={styles.buttonStyle}
            />
          </View>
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
  buttonStyle:{
    width: wp('85%'),
    height: hp('6%'),
    alignItems: 'center',
    marginTop: wp('6.5%'),
  }
});
