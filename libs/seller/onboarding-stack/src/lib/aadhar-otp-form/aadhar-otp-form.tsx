import { ErrorVariants, OtpStatus, Strings } from '@zonofi/shared';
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
import {
  getOtp,
  showToast,
  useSendOTPMutation,
  useVerifyOTPMutation,
  useLazyGetWorkspaceQuery,
  authenticate,
  useLazyGetTeamInviteQuery,
  useLazyGetPrincipalInviteQuery,
} from '@zonofi/seller-rtk-store';
import { useDispatch } from 'react-redux';
import { useAppSelector } from '@zonofi/seller-utilities';

/* eslint-disable-next-line */
export interface AadharOtpFormProps {
  navigateToNextStep: () => void;
}

const CELL_COUNT = 4;

export const AadharOtpForm: React.FC<AadharOtpFormProps> = ({
  navigateToNextStep,
}) => {
  const [value, setValue] = useState('');
  const ref = useBlurOnFulfill({ value: value, cellCount: CELL_COUNT });

  const numberRegexCheck = (otpCode: string) => {
    const numbers = otpCode.match(/\d+/g);
    const validCode = Array.isArray(numbers) ? numbers.join('') : '';
    return validCode;
  };

  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  return (
    <View style={{ flex: 1, justifyContent: 'space-between' }}>
      <View style={styles.container}>
        <Text style={styles.regularText18}>{Strings.AADHAR_OTP_HEADER}</Text>
        <View style={styles.otpContainer}>
          <Text style={styles.regularText14}>{Strings.AADHAR_OTP_TEXT}</Text>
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
        <TouchableOpacity onPress={() => {}} style={styles.resendCodeAlignment}>
          <Text style={styles.resendCodeText}>{Strings.RESEND_CODE}</Text>
          <Icon
            name="reload"
            color={colors.mediumAquamarine.color}
            size={18}
            type="material-community"
          />
        </TouchableOpacity>
      </View>
      <Button
        variant="gradient"
        text={Strings.CONTINUE_OTP}
        onPress={navigateToNextStep}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: hp(15),
    paddingBottom: hp(3),
    flex: 1,
  },
  regularText18: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
    textAlign: 'center',
    paddingHorizontal: wp(15),
    lineHeight: 25,
    marginVertical: hp(2),
  },
  regularText14: {
    ...fontConfig.default.regular,
    fontSize: 14,
    lineHeight: 30,
    textAlign: 'center',
    color: colors.manatee.color,
    marginVertical: hp(2),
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
    backgroundColor: colors.charlestonGreen.primary,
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

export default AadharOtpForm;
