import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text, TouchableEvent } from '../common';
import { Strings } from '../locales';
import Icon from 'react-native-easy-icon';
import CountDown from 'react-native-countdown-component';
import { appendCountryCode } from '@zonofi/common';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';

const maskText = (value: string, type: string) => {
  if (!value) return '';

  if (type === 'email') {
    const index = value.indexOf('@');
    if (index <= 1) return value;
    const maskedPart = '*'.repeat(Math.max(0, index - 1));
    return value[0] + maskedPart + value.slice(index);
  }
  const len = value.length;
  if (len <= 4) return appendCountryCode(value);
  const maskedPart = 'x'.repeat(Math.max(0, len - 5));
  const maskedValue = value.slice(0, 2) + maskedPart + value.slice(-3);
  return appendCountryCode(maskedValue);
};

const CELL_COUNT = 4;

interface OtpScreenViewProps {
  errorMessage: string;
  loginVal: string;
  otpToLogin: string;
  setOtpToLogin: React.Dispatch<React.SetStateAction<string>>;
  onChangeText: (text: string) => void;
  isEmail: boolean;
  onEditLoginVal: () => void;
  timer: number;
  isResendEnabled: boolean;
  onResendOTPInput: () => void;
}

export const OtpScreenView: React.FC<OtpScreenViewProps> = ({
  errorMessage,
  loginVal,
  otpToLogin,
  setOtpToLogin,
  onChangeText,
  isEmail,
  onEditLoginVal,
  timer,
  isResendEnabled,
  onResendOTPInput,
}) => {
  const displayTexts = useMemo(() => {
    return {
      sent_otp_on: `${Strings.WE_SENT_FOUR_DIGIT_VIA}`.replace(
        'X',
        `${isEmail ? 'email' : 'phone'}`
      ),
      inputValue: maskText(loginVal ?? '', isEmail ? 'email' : 'mobile'),
    };
  }, [loginVal, isEmail]);

  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: otpToLogin,
    setValue: (text) => {
      setOtpToLogin(text);
    },
  });

  const ref = useBlurOnFulfill({ value: otpToLogin, cellCount: CELL_COUNT });

  return (
    <View style={[globalStyles.alignSelfFlexStart, globalStyles.mB60]}>
      <Text
        style={[
          globalStyles.ttHovesBold24,
          globalStyles.mT50,
          { color: colors['lightTheme'].black },
        ]}
      >
        {Strings.ENTER_CODE}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          globalStyles.mT10,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {displayTexts.sent_otp_on}
      </Text>
      <View style={[globalStyles.flexRow, globalStyles.gap8]}>
        <Text
          style={[
            globalStyles.mT4,
            globalStyles.mB24,
            globalStyles.ttHovesMedium14,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {isEmail
            ? displayTexts.inputValue
            : `${Strings.MOBILE_NUM_PREFIX}${displayTexts?.inputValue}`}
        </Text>

        {errorMessage && (
          <Icon
            name="edit-2"
            color={colors['lightTheme'].grey87Opacity}
            style={[globalStyles.mT6]}
            size={14}
            onPress={onEditLoginVal}
            type="feather"
          />
        )}
      </View>
      <CodeField
        {...props}
        ref={ref}
        value={otpToLogin}
        onChangeText={onChangeText}
        cellCount={CELL_COUNT}
        rootStyle={[globalStyles.mT20]}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        renderCell={({ index, symbol, isFocused }) => (
          <Text
            key={index}
            onLayout={getCellOnLayoutHandler(index)}
            style={[
              globalStyles.ttHovesRegular24,
              globalStyles.borderRd8,
              { color: colors['lightTheme'].textPrimary },
              styles.cell,
              isFocused && { borderColor: colors['lightTheme'].black },
              errorMessage && {
                borderColor: colors['lightTheme'].darkRed,
              },
              { marginLeft: index === 0 ? 0 : 10 },
            ]}
          >
            {symbol || (isFocused ? <Cursor /> : null)}
          </Text>
        )}
      />
      <View style={[errorMessage ? globalStyles.pV10 : globalStyles.pT10]}>
        {errorMessage && (
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              { color: colors['lightTheme'].darkRed },
            ]}
          >
            {errorMessage}
          </Text>
        )}
      </View>
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View style={[globalStyles.flexRowAlCenter]}>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {Strings.RESENT_OTP_IN}
          </Text>
          <CountDown
            key={timer}
            until={timer > 0 ? timer : 0}
            digitStyle={styles.digitStyle}
            digitTxtStyle={{
              ...globalStyles.ttHovesMedium14,
              color: colors['lightTheme'].textSecondary,
            }}
            onFinish={() => setOtpToLogin('')}
            separatorStyle={{
              ...globalStyles.ttHovesRegular10,
              color: colors['lightTheme'].grey,
              marginTop: 2,
            }}
            timeToShow={['M', 'S']}
            showSeparator
            timeLabels={{ m: '', s: '' }}
          />
        </View>
        <TouchableEvent
          style={[globalStyles.flexRowAlCenter]}
          disabled={!isResendEnabled}
          onPress={onResendOTPInput}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              {
                color: isResendEnabled
                  ? colors['lightTheme'].textFour
                  : colors['lightTheme'].grey,
              },
            ]}
          >
            {Strings.RESEND_CODE}
          </Text>
        </TouchableEvent>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cell: {
    borderWidth: 1,
    textAlign: 'center',
    textAlignVertical: 'center',
    height: 50,
    flex: 1,
    borderColor: colors['lightTheme'].grey75Opacity,
  },
  digitStyle: {
    backgroundColor: colors['lightTheme'].transparent,
    width: 'auto',
    height: 'auto',
  },
});
