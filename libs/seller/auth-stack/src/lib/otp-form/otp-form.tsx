import { Strings } from '@zonofi/zono-money-helpers';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Button, colors, fontConfig } from '@zonofi/seller-design-system';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import Icon from 'react-native-easy-icon';
import CountDown from 'react-native-countdown-component';

/* eslint-disable-next-line */
export interface OtpFormProps {
  mobileNumber: string;
  navigateToHomeScreen: () => void;
}

const THREE_MINUTES = 180;
const CELL_COUNT = 4;

export const OtpForm: React.FC<OtpFormProps> = ({
  mobileNumber,
  navigateToHomeScreen,
}) => {
  const [value, setValue] = useState('');
  const [resendCodeEnabled, setResendCodeEnabled] = useState(false);
  const [isOTPInputEmpty, setIsOTPInputEmpty] = useState(true);
  const [isValid, setIsValid] = useState(true);

  const ref = useBlurOnFulfill({ value: value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  const numberRegexCheck = (otpCode: string) => {
    const numbers = otpCode.match(/\d+/g);
    const validCode = Array.isArray(numbers) ? numbers.join('') : '';
    return validCode;
  };

  useEffect(() => {
    const codearr = value?.split('');
    if (codearr.length === 4) {
      setIsOTPInputEmpty(false);
    } else {
      setIsOTPInputEmpty(true);
    }
  }, [value]);

  return (
    <View>
      <View style={styles.container}>
        <Text style={styles.regularText16}>{Strings.START_COLLECTING}</Text>
        <View style={{ paddingVertical: hp(2) }}>
          <Text style={styles.regularText14}>{Strings.WE_SENT_CODE_ON}</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
            <Text style={styles.regularText16}>
              {`${Strings.MOBILE_PREFIX} ${mobileNumber}`}
            </Text>
            <Button
              style={styles.editButtonStyle}
              onPress={() => {}}
              text={Strings.EDIT.toLocaleUpperCase()}
              variant={'plain'}
              textStyle={styles.editButtonText}
            />
          </View>
        </View>
        <View style={styles.otpContainer}>
          <Text style={styles.regularText14}>{Strings.FOUR_DIGIT_BELOW}</Text>
          <CodeField
            ref={ref}
            {...props}
            value={value}
            onChangeText={(code: string) => {
              setValue(numberRegexCheck(code));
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
                  { marginLeft: index === 0 ? 0 : 10 },
                ]}
                onLayout={getCellOnLayoutHandler(index)}
              >
                {symbol || (isFocused ? <Cursor /> : null)}
              </Text>
            )}
          />
        </View>
        {resendCodeEnabled ? (
          <TouchableOpacity
            onPress={() => {
              setResendCodeEnabled(false);
            }}
            style={styles.resendCodeAlignment}
          >
            <Text style={styles.resendCodeText}>{Strings.RESEND_CODE}</Text>
            <Icon
              name="reload"
              color={colors.mediumAquamarine.color}
              size={18}
              type="material-community"
            />
          </TouchableOpacity>
        ) : (
          <View>
            <CountDown
              until={THREE_MINUTES}
              digitStyle={styles.digitBackgroundStyle}
              digitTxtStyle={styles.digitTextStyle}
              onFinish={() => {
                setResendCodeEnabled(true);
                setValue('');
              }}
              separatorStyle={styles.seperatorStyle}
              timeToShow={['M', 'S']}
              showSeparator
              timeLabels={{ m: '', s: '' }}
            />
            <Text style={styles.expireText}>
              {`(${Strings.OTP_WILL_EXPIRE})`}
            </Text>
          </View>
        )}
      </View>
      <Button
        disabled={isOTPInputEmpty && !(isValid && value)}
        variant={!isOTPInputEmpty && isValid ? 'gradient' : 'plain'}
        text={Strings.CONFIRM_OTP}
        onPress={() => {
          navigateToHomeScreen();
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingTop: hp(1), paddingBottom: hp(3) },
  regularText16: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
    textAlign: 'center',
  },
  regularText14: {
    ...fontConfig.default.regular,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: colors.manatee.color,
  },
  codeFieldRoot: { marginVertical: wp('2%') },
  cell: {
    borderWidth: 1,
    textAlign: 'center',
    color: colors.white.color,
    borderRadius: 6,
    height: 70,
    width: 70,
    borderColor: colors.arsenic.primary,
    fontSize: 28,
    paddingTop: 10,
    lineHeight: 68,
  },
  focusCell: {
    borderColor: colors.burntSienna.color,
  },
  resendCodeText: {
    ...fontConfig.default.regular,
    color: colors.mediumAquamarine.color,
    textAlign: 'center',
  },
  otpContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  resendCodeAlignment: { flexDirection: 'row', justifyContent: 'center' },
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 'auto',
  },
  digitTextStyle: { color: colors.white.color },
  seperatorStyle: { color: 'white', marginTop: -4 },
  expireText: {
    fontSize: 12,
    color: colors.white.color,
    textAlign: 'center',
  },
  editButtonStyle: {
    backgroundColor: colors.chalestonGreen.color,
    paddingHorizontal: wp(1),
    marginHorizontal: wp(1),
    borderRadius: 4,
    paddingVertical: 2,
  },
  editButtonText: {
    ...fontConfig.default.bold,
    fontSize: 10,
    color: colors.manatee.color,
    letterSpacing: 1,
  },
});
export default OtpForm;
