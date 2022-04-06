import {
  AuthStackNavProps,
  OnboardingStackNavProps,
} from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { ROUTES, Strings } from '@zonofi/helpers';
import {
  LinearBackgroundWrapper,
  PNGS,
  SVGS,
  Button,
  ButtonVariants,
  colors,
} from '@zonofi/design-system';
import { OnboardingSwiper } from '@zonofi/auth-stack';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { ScrollView } from 'react-native-gesture-handler';



export const OnboardingSwiperScreen: React.FC<
  OnboardingStackNavProps<'OnboardingSwiperScreen'>
> = ({ navigation }) => {
  const navigateToLoginScreen = () => {
    navigation.navigate(ROUTES.AUTHSTACK, {
      screen: ROUTES.LOGIN_SCREEN,
    });
  };
  const getData=(navigation:()=>void)=>{
    return [
      {
        headerText: Strings.DISTRIBUTOR_PAYMENTS,
        bodyText: Strings.ADD_DISTRIBUTORS,
        svgComponent: (
          <View style={{ marginTop: hp('4%') }}>
            <SVGS.Group96 height={hp(40)} width={wp(85)} />
          </View>
        ),
      },
      {
        headerText: Strings.GET_COINS_ON_TASK_COMPLETION,
        bodyText: Strings.BALANCE_TO_PAY_INVOICES,
        svgComponent: (
          <View> 
            <SVGS.SplashScreenImage height={hp(45)} width={wp(85)} />
          </View>
        ),
      },
      {
        headerText: Strings.MANAGE_DUES_AND_PAYMENTS,
        bodyText: Strings.BALANCE_TO_PAY_INVOICES,
        svgComponent: (
          <View style={{ marginTop: hp('8.5%') }}>
            <SVGS.GetStarted height={hp(47)} width={wp(85)} />
          </View>
        ),
        buttonComponent: (
            <Button
              text={Strings.GET_STARTED}
              variant={ButtonVariants.gradient_filled_action}
              gradientColors={[
                colors.teritiaryButtonBackgroundColor.firstcolor,
                colors.teritiaryButtonBackgroundColor.secondcolor,
              ]}
              onPress={navigation}
              style={{
                width: wp('85%'),
                height: hp('6%'),
                alignItems: 'center',
                marginTop: wp('6.5%')
              }}
            />
        ),
      },
    ];;
  }
  return (
    <LinearBackgroundWrapper>
      <ScrollView>
      <OnboardingSwiper navigateToLoginScreen={navigateToLoginScreen} slides={getData(navigateToLoginScreen)} />
      </ScrollView>
    </LinearBackgroundWrapper>
  );
};

