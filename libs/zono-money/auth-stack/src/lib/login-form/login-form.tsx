import {
  ButtonVariants,
  colors,
  fontConfig,
  Button,
  FloatingLabelInput,
} from '@zonofi/zono-money-design-system';
import {
  InputKeyboardType,
  mobileNumberValidate,
  Strings,
  valueRequired,
} from '@zonofi/zono-money-helpers';
import React, { useEffect, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Checkbox } from 'react-native-paper';
import { Linking } from 'react-native';
import { getOtp, store, useLazySendOtpQuery } from '@zonofi/zono-money-store';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface LoginFormProps {
  navigateToOtpScreen: (otp: string, mobileNumber: string) => void;
  navigateToOtpLockScreen: () => void;
}

const MASK_PATTERN = '9999999999';
export const LoginForm: React.FC<LoginFormProps> = ({
  navigateToOtpScreen,
  navigateToOtpLockScreen,
}) => {
  const [checked, setChecked] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');
  const [isValid, setIsValid] = useState(false);
  const otp = getOtp(store.getState());

  const [sendOtp, response] = useLazySendOtpQuery();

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

  const screenEffect = Platform.select({
    native: () => {
      useFocusEffect(
        React.useCallback(() => {
          setMobileNumber('');
        }, [])
      );
    },
    web: () => {
      useEffect(() => {
        setMobileNumber('');
      }, []);
    },
  });

  screenEffect && screenEffect();

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.primaryTextStyle}>
          {Strings.ENTER_REGISTERTED_MOBILE}
        </Text>
        <View style={styles.labelContentStyle}>
          <FloatingLabelInput
            mode="flat"
            label={Strings.MOBILE_NUMBER}
            prefixText={Strings.MOBILE_PREFIX}
            initialValue={mobileNumber}
            outlineColor={colors.zonoWhite.color}
            validationRules={[valueRequired, mobileNumberValidate]}
            mask={{
              mask: MASK_PATTERN,
            }}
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
        <View>
          <View style={styles.termsConditionContainer}>
            <Checkbox
              color={colors.termscolor.green}
              uncheckedColor={colors.containerColor.color}
              status={checked ? 'checked' : 'unchecked'}
              onPress={() => {
                setChecked(!checked);
              }}
            />
            <Text style={styles.checkBoxStyling}>
              <Text style={[styles.acceptTextStyle]}>{Strings.I_ACCEPT}</Text>
              <Text
                onPress={() =>
                  Linking.openURL('https://www.zonoapp.com/terms-of-use.html')
                }
                style={styles.secondaryTextStyle}
              >
                {' ' + Strings.TERMS_CONDITION + ' '}
              </Text>
              <Text style={styles.primaryTextStyle}>{Strings.OF_ZONO}</Text>
            </Text>
          </View>
        </View>
      </View>
      <View>
        <Button
          text={
            Strings.CONTINUE[0].toLocaleUpperCase() +
            Strings.CONTINUE.slice(1).toLocaleLowerCase()
          }
          variant={ButtonVariants.gradient_filled_action}
          gradientColors={
            isValid && checked
              ? [
                  colors.teritiaryButtonBackgroundColor.firstcolor,
                  colors.teritiaryButtonBackgroundColor.secondcolor,
                ]
              : [
                  colors.blackLinearGradient.firstcolor,
                  colors.blackLinearGradient.secondcolor,
                ]
          }
          onPress={() =>
            isValid &&
            checked &&
            sendOtp({ mobileNumber: `091${mobileNumber}`, isResend: false })
          }
          style={{
            width: wp('90%'),
            alignItems: 'center',
            alignContent: 'center',
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  termsConditionContainer: {
    flexDirection: 'row',
  },
  inputTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
  },
  primaryTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 14,
    alignSelf: 'center',
    marginBottom: hp('2%'),
  },
  acceptTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 14,
  },
  secondaryTextStyle: {
    color: colors.termscolor.green,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 14,
  },
  container: {
    justifyContent: 'space-between',
    paddingHorizontal: wp('5%'),
    height: hp(60),
  },
  labelContentStyle: { paddingBottom: 20 },
  checkBoxStyling: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingRight: 40,
    paddingTop: 8,
    flexDirection: 'row',
    paddingBottom: 140,
  },
});
