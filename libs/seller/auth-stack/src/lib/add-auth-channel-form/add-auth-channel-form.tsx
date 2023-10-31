import {
  Button,
  InputField,
  Strings,
  colors,
  emailValidate,
  fontConfig,
  mobileNumberValidate,
  valueRequired,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useLocation } from 'react-router-dom';
import OtpLockMessage from '../otp-lock-message/otp-lock-message';

const TIMEOUT = 30;
const CELL_COUNT = 4;

export const AddAuthChannelForm: React.FC<any> = () => {
  const [empty, setEmpty] = useState(true);
  const [isValid, setIsValid] = useState(false);
  const [value, setValue] = useState('');
  const [otpSent, setOtpSent] = useState(true);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isOTPInputEmpty, setIsOTPInputEmpty] = useState(true);
  const [locked, setLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ time: 0, uom: 'minutes' });

  const ref = useBlurOnFulfill({ value: otp, cellCount: CELL_COUNT });

  const location = useLocation();

  //   const isPhoneAvailable = location.state.isPhoneAvailable;
  //   const isEmailAvailable = location.state.isEmailAvailable;

  const isEmailAvailable = true;

  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: otp,
    setValue: setOtp,
  });

  const numberRegexCheck = (otpCode: string) => {
    const numbers = otpCode.match(/\d+/g);
    const validCode = Array.isArray(numbers) ? numbers.join('') : '';
    return validCode;
  };

  useEffect(() => {
    const codearr = otp?.split('');
    if (codearr.length === 4) {
      setIsOTPInputEmpty(false);
    } else {
      setIsOTPInputEmpty(true);
    }
  }, [otp]);

  return (
    <View style={styles.root}>
      <View style={styles.container}>
        <View style={styles.alignItemCenter}>
          <Text
            style={[
              styles.semiBold20,
              styles.textCenter,
              { flexWrap: 'wrap', paddingTop: hp(2) },
            ]}
          >
            2-Step Authentication
          </Text>
          <View style={{ flexWrap: 'wrap', paddingTop: hp(4) }}>
            <Text
              style={[
                styles.semiBold22,
                styles.textCenter,
                { flexWrap: 'wrap', paddingTop: hp(2) },
              ]}
            >
              {Strings.MFA_CHANNEL_NOT_ADDED.replace(
                'X',
                isEmailAvailable ? 'phone number' : 'email'
              )}
            </Text>
            <Text
              style={[
                styles.regular16,
                styles.textCenter,
                { flexWrap: 'wrap', paddingTop: hp(2) },
              ]}
            >
              {Strings.MFA_CHANNEL_MANDATORY.replace(
                'X',
                isEmailAvailable ? 'Phone Number' : 'Email'
              ).replace('x', isEmailAvailable ? 'phone number' : 'email')}
            </Text>
          </View>
        </View>

        <View style={styles.codeFieldArea}>
          {otpSent ? (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <View style={styles.columnCenter}>
                <Text style={styles.regular14Light}>
                  {Strings.WE_SENT_CODE_ON}
                </Text>
                <Text style={[styles.regular24, { paddingVertical: 10 }]}>
                  {isEmailAvailable
                    ? `${Strings.MOBILE_PREFIX} ${value.slice(
                        0,
                        5
                      )} ${value.slice(5)}`
                    : value}
                </Text>
                <Text style={styles.regular14Light}>
                  Enter the 4 digit code below
                </Text>
              </View>

              <CodeField
                {...props}
                ref={ref}
                value={otp}
                onChangeText={(code: string) => {
                  setOtp(numberRegexCheck(code));
                }}
                cellCount={CELL_COUNT}
                rootStyle={styles.codeFieldRoot}
                keyboardType="number-pad"
                textContentType="oneTimeCode"
                renderCell={({ index, symbol, isFocused }) => (
                  <Text
                    key={index}
                    style={[
                      styles.cell,
                      isFocused && styles.focusCell,
                      !_.isEmpty(error) && {
                        borderColor: colors.venetianRed.color,
                      },
                      { marginLeft: index === 0 ? 0 : 10 },
                    ]}
                    onLayout={getCellOnLayoutHandler(index)}
                  >
                    {symbol || (isFocused ? <Cursor /> : null)}
                  </Text>
                )}
              />
              <View style={[styles.center, { width: wp(20) }]}>
                {locked ? (
                  <OtpLockMessage
                    error={error}
                    timeLeft={timeLeft.time}
                    uom={timeLeft.uom}
                    setError={setError}
                    setLocked={setLocked}
                  />
                ) : !_.isEmpty(error) ? (
                  <Text style={styles.error}>{error}</Text>
                ) : null}
              </View>
            </View>
          ) : isEmailAvailable ? (
            <View style={styles.center}>
              <InputField
                label={'Mobile Number'}
                initialValue={value}
                validationRules={[valueRequired, mobileNumberValidate]}
                prefix={!_.isEmpty(value) ? Strings.MOBILE_PREFIX : ''}
                onValidate={(isValid, text) => {
                  setValue(text);
                  //   setLocked(false);
                  //   setError('');
                  setIsValid(isValid);
                  //   setDisableBtn(false);
                }}
                maxLength={10}
                width={wp(20)}
                displayError={false}
                onSubmitEditing={() => {}}
              />
              <Text style={styles.regular12}>
                {Strings.FOUR_DIGIT_CODE_SENT}
              </Text>
            </View>
          ) : (
            <View style={styles.center}>
              <InputField
                label={'Email Id'}
                initialValue={value}
                validationRules={[valueRequired, emailValidate]}
                onValidate={(isValid, text) => {
                  setValue(text);
                  //   setLocked(false);
                  //   setError('');
                  setIsValid(isValid);
                  //   setDisableBtn(false);
                }}
                width={wp(20)}
                displayError={false}
                onSubmitEditing={() => {}}
              />
              <Text style={styles.regular12}>
                {Strings.FOUR_DIGIT_CODE_SENT}
              </Text>
            </View>
          )}
        </View>
      </View>

      {otpSent ? (
        <Button
          disabled={isOTPInputEmpty || locked}
          variant={!isOTPInputEmpty && !locked ? 'gradient' : 'plain'}
          gradientColors={Object.values(colors.darkBlueLinearGradient)}
          text={'Enable Authentication & Login'}
          plainColor={colors.chineseWhite.primary}
          outerStyle={styles.buttonContainer}
          textStyle={[
            styles.buttonText,
            {
              color:
                !isOTPInputEmpty && !locked
                  ? colors.white.color
                  : colors.gray.primary,
            },
          ]}
          onPress={() => {}}
        />
      ) : (
        <Button
          disabled={empty && !isValid}
          variant={!empty && isValid ? 'gradient' : 'plain'}
          gradientColors={Object.values(colors.darkBlueLinearGradient)}
          text={'Continue'}
          plainColor={colors.chineseWhite.primary}
          outerStyle={styles.buttonContainer}
          textStyle={[
            styles.buttonText,
            {
              color: !empty ? colors.white.color : colors.gray.primary,
            },
          ]}
          onPress={() => {}}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    paddingVertical: hp(4),
    paddingHorizontal: wp(4),
    backgroundColor: colors.white.color,
    borderRadius: 22,
  },
  container: {
    width: 400,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textCenter: {
    textAlign: 'center',
  },
  alignItemCenter: {
    alignItems: 'center',
  },
  paddingVertical: {
    paddingVertical: hp(2),
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  columnCenter: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  regular16: {
    fontSize: 16,
    lineHeight: 20,
    color: colors.eerieBlack.teritiary,
    ...fontConfig.default.segoeRegular,
  },
  regular24: {
    fontSize: 24,
    lineHeight: 28,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
  },
  semiBold22: {
    fontSize: 22,
    lineHeight: 28,
    ...fontConfig.default.segoeSemiBold,
    color: colors.eerieBlack.teritiary,
  },
  semiBold20: {
    fontSize: 20,
    lineHeight: 28,
    ...fontConfig.default.segoeSemiBold,
    color: colors.eerieBlack.teritiary,
  },
  regular14: {
    ...fontConfig.default.segoeRegular,
    fontSize: 14,
    color: colors.eerieBlack.teritiary,
    lineHeight: 20,
  },
  regular14Light: {
    fontSize: 14,
    lineHeight: 19,
    ...fontConfig.default.segoeRegular,
    color: colors.manatee.color,
  },
  regular12: {
    fontSize: 12,
    lineHeight: 16,
    ...fontConfig.default.segoeRegular,
    color: colors.manatee.color,
  },
  buttonContainer: {
    paddingTop: hp(2),
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
  },
  codeFieldArea: {
    minHeight: 320,
    justifyContent: 'center',
  },
  center: {
    alignItems: 'center',
    paddingVertical: hp(1.5),
  },
  codeFieldRoot: {
    marginTop: hp(2),
  },
  cell: {
    borderWidth: 1,
    textAlign: 'center',
    color: colors.eerieBlack.teritiary,
    borderRadius: 6,
    height: 70,
    width: 70,
    borderColor: colors.lavenderGray.color,
    fontSize: 28,
    lineHeight: 68,
    ...fontConfig.default.segoeBold,
  },
  focusCell: {
    borderColor: colors.indigo.color,
  },
  error: {
    ...fontConfig.default.segoeBold,
    fontSize: 14,
    lineHeight: 16,
    color: colors.venetianRed.color,
    textAlign: 'center',
    paddingVertical: hp(1),
  },
});
