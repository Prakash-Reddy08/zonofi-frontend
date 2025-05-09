import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../../Assets';
import CountDown from 'react-native-countdown-component';
import Icon from 'react-native-easy-icon';
import {
  Button,
  Strings,
  ThemeContext,
  colors,
  fontConfig,
} from '@zonofi/shared';
import {
  CodeField,
  Cursor,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import {
  getEmailOtp,
  getOtp,
  useAppSelector,
  useResendOTPMutation,
  useVerifyOTPPrincipalInviteMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';

const CELL_COUNT = 4;
const RESEND_COUNTER_SECONDS = 120;

export interface InviteVerifyContactProps {
  contact: string;
  contactType: 'mobile' | 'email';
  onContactVerified: (verifiedContactType: 'mobile' | 'email') => any;
  isLoading: boolean;
}

export const InviteVerifyContact: React.FC<InviteVerifyContactProps> = ({
  contact,
  contactType,
  onContactVerified,
  isLoading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [value, setValue] = useState('');
  const [key, setKey] = useState(0);
  const [locked, setLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ time: 0, uom: 'minutes' });
  const [resendCodeEnabled, setResendCodeEnabled] = useState(false);
  const [isOTPInputEmpty, setIsOTPInputEmpty] = useState(true);
  const [verifyUser, verifyUserResponse] =
    useVerifyOTPPrincipalInviteMutation();
  const [resendOtp, resendOTPResponse] = useResendOTPMutation();
  const [error, setError] = useState('');
  const otpFromStore = useAppSelector(getOtp);
  const otpFromStoreEmail = useAppSelector(getEmailOtp);

  useEffect(() => {
    if (contactType === 'mobile') {
      if (otpFromStore) {
        setValue(otpFromStore);
      }
    } else {
      if (otpFromStoreEmail) {
        setValue(otpFromStoreEmail);
      }
    }
  }, [otpFromStore, otpFromStoreEmail, contactType]);

  const numberRegexCheck = (otpCode: string) => {
    const numbers = otpCode.match(/\d+/g);
    const validCode = Array.isArray(numbers) ? numbers.join('') : '';
    return validCode;
  };

  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: value,
    setValue: setValue,
  });

  const resendOTPInput = () => {
    if (contactType === 'mobile') {
      resendOtp({
        authChannel: 'mobile',
        mobile: contact,
      });
      setValue('');
      setKey(key + 1);
    } else {
      resendOtp({
        authChannel: 'email',
        email: contact,
      });
      setValue('');
      setKey(key + 1);
    }
  };

  const onSubmit = () => {
    if (contactType === 'mobile') {
      verifyUser({
        authChannel: 'mobile',
        mobile: contact,
        otp: value,
        mfaStatus: false,
      });
    } else {
      verifyUser({
        authChannel: 'email',
        email: contact,
        otp: value,
        mfaStatus: false,
      });
    }
  };

  useEffect(() => {
    const codearr = value?.split('');
    if (codearr.length === 4) {
      setIsOTPInputEmpty(false);
    } else {
      setIsOTPInputEmpty(true);
    }
  }, [value]);

  useEffect(() => {
    if (verifyUserResponse?.isSuccess && verifyUserResponse?.data) {
      console.log(verifyUserResponse?.data);
      onContactVerified(contactType);
    }
  }, [verifyUserResponse]);

  useEffect(() => {
    if (resendOTPResponse.isSuccess && resendOTPResponse.data) {
      if (resendOTPResponse?.data?.sendOtp) {
        setValue(resendOTPResponse?.data?.otp?.toString());
        setError(resendOTPResponse?.data?.message);
      } else {
        const resendAttemptsLeft = resendOTPResponse?.data?.resendAttemptsLeft;
        const message = resendOTPResponse?.data?.message;
        const timeLeft = resendOTPResponse?.data?.timeLeft;
        const uom = resendOTPResponse?.data?.uom;
        if (message) {
          setError(message);
          if (resendAttemptsLeft === 0 && timeLeft) {
            setValue('');
            setResendCodeEnabled(false);
            setKey(key + 1);
            setLocked(true);
            setTimeLeft({ time: timeLeft, uom: uom });
          }
        }
      }
    } else if (resendOTPResponse.isError) {
      console.log('resendOTPResponse: ', resendOTPResponse);
      setError((resendOTPResponse?.error as any)?.data?.message);
    }
  }, [resendOTPResponse]);

  const isBtnDisabled = useMemo(() => {
    return (
      isOTPInputEmpty ||
      locked ||
      resendOTPResponse?.isLoading ||
      verifyUserResponse?.isLoading ||
      isLoading
    );
  }, [
    isOTPInputEmpty,
    locked,
    resendOTPResponse?.isLoading,
    verifyUserResponse?.isLoading,
    isLoading,
  ]);

  return (
    <View style={styles.root}>
      <Image
        source={{
          uri: SVGS.OTPIcon,
        }}
        style={[
          {
            height: 100,
            width: 100,
          },
        ]}
      />
      <View style={styles.message}>
        <Text
          style={[
            styles.heading,
            { ...theme.fontConfig.bold, color: colors.eerieBlack.teritiary },
          ]}
        >
          {`Verify ${contactType === 'mobile' ? 'Mobile Number' : 'Email'}`}
        </Text>
        <Text
          style={[
            styles.info,
            { ...theme.fontConfig.regular, color: colors.eerieBlack.opacity40 },
          ]}
        >
          {Strings.WE_SENT_CODE_ON}
        </Text>
        <Text style={styles.phoneNumber}>
          {contactType === 'mobile' ? '+91 ' + contact?.slice(3) : contact}
        </Text>
        <Text
          style={[
            styles.info,
            { ...theme.fontConfig.regular, color: colors.eerieBlack.opacity40 },
          ]}
        >
          {Strings.AADHAR_OTP_TEXT}
        </Text>
      </View>
      <View style={styles.input}>
        <CodeField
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
                !isEmpty(false) && {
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
        <View style={[styles.resendOtp]}>
          <Text style={styles.expireText}>
            {`${Strings.RESEND_OTP_IN} `}
            {
              // @ts-ignore
              <CountDown
                key={key}
                until={locked ? 0 : RESEND_COUNTER_SECONDS}
                // @ts-ignore
                digitStyle={styles.digitBackgroundStyle}
                digitTextStyle={styles.digitTextStyle}
                onFinish={() => {
                  if (!locked) {
                    setResendCodeEnabled(true);
                  }
                  setValue('');
                }}
                separatorStyle={styles.seperatorStyle}
                timeToShow={['M', 'S']}
                showSeparator
                timeLabels={{ m: '', s: '' }}
              />
            }{' '}
          </Text>
          <TouchableOpacity
            onPress={() => {
              setResendCodeEnabled(false);
              resendOTPInput();
              setError(
                verifyUserResponse?.data?.loginAttemptsLeftmessage ?? ''
              );
            }}
            style={styles.resendCodeAlignment}
            disabled={!resendCodeEnabled}
          >
            <Text
              style={[
                styles.resendCodeText,
                {
                  color: resendCodeEnabled
                    ? colors.apple.color
                    : colors.gray.primary,
                },
              ]}
            >
              {Strings.RESEND_OTP}
            </Text>
            <Icon
              name="reload"
              color={
                resendCodeEnabled ? colors.apple.color : colors.gray.primary
              }
              size={18}
              type="material-community"
            />
          </TouchableOpacity>
        </View>
      </View>
      <Button
        disabled={isBtnDisabled}
        text="Verify"
        variant={!isBtnDisabled ? 'gradient' : 'plain'}
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={colors.chineseWhite.primary}
        outerStyle={styles.buttonOuter}
        textStyle={[
          styles.buttonText,
          {
            color: !isBtnDisabled ? colors.white.color : colors.gray.primary,
          },
        ]}
        onPress={onSubmit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    // @ts-ignore
    marginBottom: '2rem',
    width: '90%',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 23,
    // @ts-ignore
    marginVertical: '2rem',
  },
  info: {
    fontSize: 13,
    marginBottom: 10,
  },
  phoneNumber: {
    fontSize: 24,
    marginBottom: 10,
  },
  input: {
    // @ts-ignore
    marginBottom: '3rem',
  },
  codeFieldRoot: {
    marginBottom: 10,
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
    ...fontConfig.default.barlowSemiBold,
  },
  focusCell: {
    borderColor: colors.indigo.color,
  },
  resendOtp: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  expireText: {
    fontSize: 14,
    color: colors.manatee.color,
    textAlign: 'center',
    ...fontConfig.default.segoeRegular,
  },
  resendCodeText: {
    ...fontConfig.default.segoeBold,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
  },
  resendCodeAlignment: { flexDirection: 'row', justifyContent: 'center' },
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 'auto',
  },
  digitTextStyle: {
    color: colors.eerieBlack.teritiary,
    ...fontConfig.default.segoeRegular,
  },
  seperatorStyle: {
    color: colors.eerieBlack.teritiary,
    marginTop: -4,
  },
  buttonOuter: {
    width: '90%',
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
  },
  error: {
    ...fontConfig.default.segoeBold,
    fontSize: 14,
    lineHeight: 16,
    color: colors.venetianRed.color,
    textAlign: 'center',
  },
});
