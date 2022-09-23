import { OnboardingStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { View, ScrollView } from 'react-native';
import { ROUTES, Strings } from '@zonofi/zono-money-helpers';
import {
  LinearBackgroundWrapper,
  SVGS,
} from '@zonofi/zono-money-design-system';
import { OnboardingSwiper } from '@zonofi/zono-money-onboarding-stack';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const OnboardingSlideList = [
  {
    headerText: Strings.DISTRIBUTOR_PAYMENTS,
    bodyText: Strings.ADD_DISTRIBUTORS,
    svgComponent: (
      <View style={{ marginTop: hp('4%') }}>
        <SVGS.Group96 height={hp(40)} width={wp(85)} />
      </View>
    ),
    showButton: false,
  },
  {
    headerText: Strings.GET_COINS_ON_TASK_COMPLETION,
    bodyText: Strings.BALANCE_TO_PAY_INVOICES,
    svgComponent: (
      <View>
        <SVGS.SplashScreenImage height={hp(45)} width={wp(85)} />
      </View>
    ),
    showButton: false,
  },
  {
    headerText: Strings.MANAGE_DUES_AND_PAYMENTS,
    bodyText: Strings.BALANCE_TO_PAY_INVOICES,
    svgComponent: (
      <View style={{ marginTop: hp('11%') }}>
        <SVGS.GetStarted height={hp(47)} width={wp(85)} />
      </View>
    ),
    showButton: true,
  },
];

export const OnboardingSwiperScreen: React.FC<
  OnboardingStackNavProps<'OnboardingSwiperScreen'>
> = ({ navigation }) => {
  const navigateToLoginScreen = () => {
    navigation.navigate(ROUTES.AUTHSTACK, {
      screen: ROUTES.LOGIN_SCREEN,
    });
  };

  return (
    <LinearBackgroundWrapper>
      <ScrollView>
        <OnboardingSwiper
          navigateToLoginScreen={navigateToLoginScreen}
          slides={OnboardingSlideList}
        />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};
