import {
  ButtonVariants,
  colors,
  fontConfig,
  Button,
  FloatingLabelInput,
} from '@zonofi/design-system';
import {
  InputKeyboardType,
  mobileNumberValidate,
  Strings,
  valueRequired,
} from '@zonofi/helpers';
import React, { useEffect, useState } from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

import { View, Text, StyleSheet } from 'react-native';
import { getCustomerInvite, getOtp, store, useLazySendOtpQuery } from '@zonofi/store';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface MobileNumberChangeProps {
  navigateToOtpScreen: (OTP: string, mobileNumber: string) => void;
  navigateToOtpLockScreen: () => void;
}

const MASK_PATTERN = '9999999999';
export const MobileNumberChange: React.FC<MobileNumberChangeProps> = ({
  navigateToOtpScreen,
  navigateToOtpLockScreen
}) => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [isValid, setIsValid] = useState(false);
  const otp = getOtp(store.getState());
  const [sendOtp, response] = useLazySendOtpQuery();
  const custInviteData = getCustomerInvite(store.getState());

  useEffect(() => {
    if (response) {
      if (!response.isLoading) {
        if (response.isSuccess && response.data) {
          if (response.data.attemptsLeft === 0) {
            navigateToOtpLockScreen();
          } else {
            if (!_.isUndefined(response.data.otp)) {
              if (otp === response.data.otp.toString()) {
                navigateToOtpScreen(response.data.otp.toString(), mobileNumber);
              }
            } else {
              navigateToOtpLockScreen();
            }
          }

        }
      }
    }
  }, [response, otp]);

  return (
    <View style={styles.container}>
      <View style={styles.buttonContainer}>
        <Text style={styles.primaryTextStyle}>
          {Strings.REGISTERTED_MOBILE}
        </Text>
        <Text style={styles.mobileNumberTextStyle}>
          { custInviteData.buyer?.phone && custInviteData.buyer?.phone.startsWith("091") 
          ? custInviteData.buyer?.phone.slice(3): 
            custInviteData.buyer?.phone}
        </Text>
        <View style={styles.labelContentStyle}>
          <Text style={styles.numberChangeTextStyle}>
            {Strings.REQUEST_FOR_NUMBER_CHANGE}
          </Text>
          <FloatingLabelInput
            mode="flat"
            label={Strings.NAME_OF_THE_RETAILER}
            prefixText=""
            initialValue={custInviteData.buyer ? custInviteData.buyer.name : ''}
            disabled={true}
            outlineColor={colors.zonoWhite.color}
            validationRules={[valueRequired]}
            prefixTextStyle={styles.prefixTextStlye}
            inputStyle={styles.inputTextStyle}
            keyboardType={InputKeyboardType.TEXT}
          />
        </View>

        <View style={styles.subLabelContentStyle}>
          <FloatingLabelInput
            mode="flat"
            label={Strings.NEW_MOBILE_NUMBER}
            prefixText=""
            initialValue=""
            outlineColor={colors.zonoWhite.color}
            validationRules={[valueRequired, mobileNumberValidate]}
            mask={{
              mask: MASK_PATTERN,
            }}
            prefixTextStyle={styles.prefixTextStlye}
            inputStyle={styles.inputTextStyle}
            keyboardType={InputKeyboardType.PHONE}
            maxLength={10}
            onChangeText={(value) => {
              setMobileNumber(value);
            }}
            onValidate={(isValid) => {
              setIsValid(isValid);
            }}
          />
        </View>
      </View>

      <Button
        text={Strings.CONFIRM}
        variant={ButtonVariants.gradient_filled_action}
        gradientColors={
          isValid
            ? [
              colors.teritiaryButtonBackgroundColor.firstcolor,
              colors.teritiaryButtonBackgroundColor.secondcolor,
            ]
            : [
              colors.blackLinearGradient.firstcolor,
              colors.blackLinearGradient.secondcolor,
            ]
        }
        onPress={() => isValid &&
          sendOtp({ mobileNumber: `091${mobileNumber}`, isResend: false })}
        style={{
          width: wp('90%'),
          alignItems: 'center',
          alignContent: 'center',
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  cardStyle: {
    margin: wp('1%'),
    paddingHorizontal: wp('7%'),
    paddingBottom: hp('7%'),
    color: colors.containerColor.color,
  },
  termsConditionContainer: {
    flexDirection: 'row',
  },
  buttonContainer: {
    marginBottom: hp('0%'),
    color: colors.containerColor.color,
  },
  prefixTextStlye: { color: colors.zonoWhite.color },
  inputTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
  },
  primaryTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 14,
    alignSelf: 'center',
    marginTop: hp('2%'),
  },
  numberChangeTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 20,
    marginBottom: hp('2%'),
  },
  acceptTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 14,
  },
  placeholderTextStlye: { color: colors.zonoWhite.color },
  secondaryTextStyle: {
    color: colors.termscolor.green,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 14,
  },
  termsTextStyle: { color: colors.zonoWhite.color },
  container: {
    margin: wp('1%'),
    paddingHorizontal: wp('5%'),
  },
  logoContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    flex: 1,
    marginTop: hp('3%'),
    color: colors.blackLinearGradient.secondcolor,
  },
  labelContentStyle: { paddingBottom: hp('1%') },
  subLabelContentStyle: { paddingBottom: hp('12%') },
  buttonStyle: {
    width: wp('90%'),
    alignItems: 'center',
    alignContent: 'center',
  },
  mobileNumberTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontSize: 20,
    textAlign: 'center',
    marginBottom: hp('4%'),
  },
});
