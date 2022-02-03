import { AuthStackNavProps } from '../../../navigation/stack-param-list';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ROUTES, Strings } from '@zonofi/helpers';
import {
  RootState,
  cacheKeys,
  useCreateUserMutation,
  UserAuthResponse,
} from '@zonofi/store';
import { AnyAction, ThunkDispatch } from '@reduxjs/toolkit';
import { connect, useSelector } from 'react-redux';
import { LoginForm } from '@zonofi/auth-stack';
import { colors, fontConfig, SVGS } from '@zonofi/design-system';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';
import Zono from '../../../../src/assets/svgs/zono_login.svg';

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = ({
  navigation,
}) => {
  // const [createUser, result] = useCreateUserMutation({
  //   fixedCacheKey: cacheKeys.USER_AUTH,
  // });

  const navigateToOtpScreen = (otp: string, mobileNumber: string) => {
    navigation.navigate('OtpScreen', {
      otp: otp,
      mobileNumber: mobileNumber,
    });
  };

  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ flex: 1 }}
    >
      <ScrollView style={{ flex: 1, width: '100%' }}>
        <View style={styles.logoContainer}>
          <View style={styles.rectangle}>
            <SVGS.ZonoFiLogo />
          </View>
          {/* <View style={styles.logoTextRow}> */}
          <Text style={styles.logoText}>
            {Strings.ZONOFI.toLocaleUpperCase()}
          </Text>
          {/* </View> */}
        </View>

        <LoginForm
          navigateToOtpScreen={(otp, mobileNumber) =>
            navigateToOtpScreen(otp, mobileNumber)
          }
        />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  logoContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    // flex: 1,
    marginTop: hp('15%'),
    marginBottom: hp('4%'),
    color: colors.blackLinearGradient.secondcolor,
    // width:'100%',
    // height:'80%',
    // color: colors.zonoRosePink.color,
    // width:wp('10'),
    // height:hp('10')
  },
  logoText: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 18,
    justifyContent: 'center',
    letterSpacing: 3,
    paddingTop: hp('1%'),
  },

  rectangle: {
    height: 103,
    width: 103,
    backgroundColor: colors.blackLinearGradient.secondcolor,
    // position: 'absolute',
    // zIndex: 99,
    // top: '3%',
    // left: '37%',
    borderRadius: 33,
  },
});
