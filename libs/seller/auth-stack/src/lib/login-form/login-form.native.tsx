import React, { useState, useEffect } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { FloatingLabelInput } from '@zonofi/zono-money-design-system';
import { Button, colors, fontConfig } from '@zonofi/seller-design-system';
import {
  ErrorVariants,
  InputKeyboardType,
  mobileNumberValidate,
  Strings,
  valueRequired,
} from '@zonofi/zono-money-helpers';
import { Checkbox } from 'react-native-paper';
import { useDispatch } from 'react-redux';
import { showToast, useSendOTPMutation } from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface LoginFormProps {
  navigateToOtpScreen: (value: string, isMobile?: boolean) => void;
  mobileLogin?: boolean;
}

const MASK_PATTERN = '9999999999';

export const LoginForm: React.FC<LoginFormProps> = ({
  navigateToOtpScreen,
}) => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [isValid, setIsValid] = useState(false);
  const [checked, setChecked] = useState(false);
  const dispatch = useDispatch();

  const [sendOTP, sendOTPResponse] = useSendOTPMutation();

  useEffect(() => {
    if (sendOTPResponse?.isSuccess && sendOTPResponse?.data) {
      navigateToOtpScreen(mobileNumber);
      //@ts-ignore
      if (sendOTPResponse?.data?.message === Strings.OTP_MAX_LIMIT_MSG) {
        dispatch(
          showToast({
            canDisplay: true,
            message: sendOTPResponse?.data?.loginAttemptsLeftMessage,
            responseStatus: 'Error',
            type: ErrorVariants.WARNING,
          })
        );
      }
    } else if (
      sendOTPResponse?.isError &&
      //@ts-ignore
      sendOTPResponse?.error?.data?.statusCode == 422
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          //@ts-ignore
          message: sendOTPResponse?.error?.data?.message,
          responseStatus: 'Error',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [sendOTPResponse]);

  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.titleText}>{Strings.LETS_GET_STARTED}</Text>
        <View style={{ paddingVertical: hp(2) }}>
          <FloatingLabelInput
            mode="flat"
            label={Strings.MOBILE_NUMBER}
            prefixText={Strings.MOBILE_PREFIX}
            initialValue={mobileNumber}
            outlineColor={colors.white.color}
            validationRules={[valueRequired, mobileNumberValidate]}
            mask={{
              mask: MASK_PATTERN,
            }}
            keyboardType={InputKeyboardType.PHONE}
            maxLength={10}
            onChangeText={(value) => {
              setMobileNumber(value);
            }}
            onValidate={(isValid) => {
              setIsValid(isValid);
            }}
            cursorHidden={false}
          />
        </View>
        <View style={styles.center}>
          <Text
            style={[
              styles.regularText,
              {
                color: colors.manatee.color,
              },
            ]}
          >
            {Strings.OTP_STATEMENT}
          </Text>
          <View style={styles.termsConditionContainer}>
            <Checkbox
              color={colors.mediumSeaGreen.color}
              uncheckedColor={colors.charlestonGreen.primary}
              status={checked ? 'checked' : 'unchecked'}
              onPress={() => {
                setChecked(!checked);
              }}
            />
            <Text>
              <Text
                style={[
                  styles.regularText,
                  {
                    color: colors.cadetGrey.color,
                  },
                ]}
              >
                {Strings.I_ACCEPT}
              </Text>
              <Text
                onPress={() =>
                  Linking.openURL('https://www.zonoapp.com/terms-of-use.html')
                }
                style={[
                  styles.regularText,
                  {
                    color: colors.mediumSeaGreen.color,
                  },
                ]}
              >
                {` ${Strings.TERMS_CONDITION} `}
              </Text>
              <Text
                style={[
                  styles.regularText,
                  {
                    color: colors.cadetGrey.color,
                  },
                ]}
              >
                {Strings.OF_ZONO}
              </Text>
            </Text>
          </View>
        </View>
      </View>
      <Button
        variant={isValid && checked ? 'gradient' : 'plain'}
        text={Strings.LOGIN}
        disabled={!(isValid && checked)}
        onPress={() => sendOTP({ mobile: `091${mobileNumber}` })}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    flex: 1,
  },
  center: { alignItems: 'center' },
  titleText: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
    textAlign: 'center',
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  termsConditionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
});

export default LoginForm;
