import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  Button,
  InputField,
  InputKeyboardType,
  colors,
  fontConfig,
  mobileNumberValidate,
  valueRequired,
} from '@zonofi/shared';
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TextInput } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface AddMobileFormProps {}

const MASK_PATTERN = '9999999999';

export const AddMobileForm: React.FC<AddMobileFormProps> = () => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [isValid, setIsValid] = useState(false);

  return (
    <View style={styles.outerContainer}>
      <View style={styles.container}>
        <View style={styles.center}>
          <img src={Z_SVGS.PharmarackLogo} />
        </View>
        <View style={styles.center}>
          <Text style={styles.regular16}>
            To ensure a seamless login experience and keep you in the loop for
            important notifications, kindly verify your mobile number.
          </Text>
        </View>
        <View style={[styles.center, { paddingVertical: hp(1) }]}>
          <Text style={styles.bold14}>{`Email`}</Text>
          <Text style={styles.regular24}>{`padmasri.estate@gmail.com`}</Text>
          <InputField
            label={'Mobile Number'}
            prefix={'+91'}
            initialValue={mobileNumber}
            validationRules={[valueRequired, mobileNumberValidate]}
            mask={{
              mask: MASK_PATTERN,
            }}
            maxLength={10}
            onChangeText={(value) => {
              setMobileNumber(value);
            }}
            onValidate={(isValid) => {
              setIsValid(isValid);
            }}
          />
          <Text style={styles.regular12}>
            {`A 4 digit OTP will be sent to your phone`}
          </Text>
        </View>
      </View>
      <Button
        variant="gradient"
        gradientColors={Object.values(colors.darkBlueLinearGradient)}
        text="Generate OTP"
        outerStyle={{ paddingVertical: hp(2) }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: { flex: 1, paddingVertical: hp(3), paddingHorizontal: wp(5) },
  container: { flex: 1, justifyContent: 'space-between', alignItems: 'center' },
  center: { alignItems: 'center' },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  regular20: {
    fontSize: 20,
    lineHeight: 26,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
  },
  bold20: {
    fontSize: 20,
    lineHeight: 26,
    ...fontConfig.default.segoeBold,
    color: colors.eerieBlack.teritiary,
  },
  regular14: {
    fontSize: 14,
    lineHeight: 20,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
  },
  bold14: {
    fontSize: 14,
    lineHeight: 20,
    ...fontConfig.default.segoeBold,
    color: colors.eerieBlack.teritiary,
  },
  regular24: {
    fontSize: 24,
    lineHeight: 28,
    ...fontConfig.default.segoeRegular,
    color: colors.metallicSilver.primaryShade,
  },
  regular12: {
    fontSize: 12,
    lineHeight: 16,
    ...fontConfig.default.segoeRegular,
    color: colors.manatee.color,
  },
  regular16: {
    ...fontConfig.default.segoeRegular,
    fontSize: 16,
    color: colors.eerieBlack.teritiary,
    lineHeight: 21,
    textAlign: 'center',
  },
});

export default AddMobileForm;
