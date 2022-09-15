import { Strings } from '@zonofi/helpers';
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '@zonofi/seller-app-design-system';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface OtpFormProps {
  mobileNumber: string;
}

const THREE_MINUTES = 180;
const CELL_COUNT = 4;

export const OtpForm: React.FC<OtpFormProps> = ({ mobileNumber }) => {
  const [value, setValue] = useState('');
  const [resendCodeEnabled, setResendCodeEnabled] = useState(true);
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

  return (
    <View>
      <View>
        <Text style={styles.regularText16}>{Strings.START_COLLECTING}</Text>
        <View style={{ paddingVertical: hp(2) }}>
          <Text style={styles.regularText14}>{Strings.WE_SENT_CODE_ON}</Text>
          <Text style={styles.regularText16}>
            {`${Strings.MOBILE_PREFIX} ${mobileNumber}`}
          </Text>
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
          <TouchableOpacity onPress={() => {}} style={styles.row}>
            {/* <View style={styles.resendCodeAlignment}> */}
            <Text style={styles.resendCodeText}>{Strings.RESEND_CODE}</Text>
            <Icon
              name="reload"
              color={colors.mediumAquamarine.color}
              size={18}
              type="material"
            />
            {/* </View> */}
          </TouchableOpacity>
        ) : (
          <View>
            {/* <CountDown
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
            /> */}
            {/* <Text style={styles.expireText}>{Strings.OTP_WILL_EXPIRE}</Text> */}
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  regularText16: {
    fontSize: 16,
    color: colors.white.color,
    fontFamily: 'FiraSans-Regular',
    textAlign: 'center',
  },
  regularText14: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: 'FiraSans-Regular',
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
    borderColor: colors.arsenic.color,
    fontSize: 28,
    paddingTop: 10,
    lineHeight: 68,
  },
  focusCell: {
    borderColor: colors.burntSienna.color,
  },
  row: { flexDirection: 'row' },
  resendCodeText: {
    color: colors.mediumAquamarine.color,
    textAlign: 'center',
  },
  otpContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
export default OtpForm;
