import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  getUser,
  useAppSelector,
  useUserSendOtpMutation,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  Environment,
  InputField,
  SHARED_SVGS,
  Strings,
  ThemeContext,
  colors,
  fontConfig,
  getConfigValue,
  mobileNumberValidate,
  valueRequired,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface AddMobileFormProps {
  email: string;
  navigateToOtpScreen: (value: string, isMobile?: boolean) => void;
}

const MASK_PATTERN = '9999999999';

export const AddMobileForm: React.FC<AddMobileFormProps> = ({
  email,
  navigateToOtpScreen,
}) => {
  const { theme } = useContext(ThemeContext);
  const [mobileNumber, setMobileNumber] = useState('');
  const [isValid, setIsValid] = useState(false);
  const [post, response] = useUserSendOtpMutation();
  const userId = useAppSelector(getUser).id;
  const [error, setError] = useState('');
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const onSubmit = () => {
    post({
      authChannel: 'mobile',
      mobile: `091${mobileNumber}`,
      userId: userId,
    });
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      if (response.data.mobile.sendOtp) {
        setError('');
        navigateToOtpScreen(mobileNumber, true);
      } else if (response.data?.mobile?.message) {
        setError(response.data.mobile.message);
      }
    }
  }, [response]);

  return (
    <View style={styles.outerContainer}>
      <View style={styles.container}>
        <View style={styles.center}>
          {/* <img src={Z_SVGS.PharmarackVertical} /> */}
          <img
            src={isPharmConnect ? SHARED_SVGS.brandLogo : Z_SVGS.ZonoLogo}
            style={{
              ...styles.brandLogo,
              width: isPharmConnect ? '15vw' : '8vw',
            }}
            alt="logo"
          />
        </View>
        <View style={[styles.center, { width: wp(20) }]}>
          <Text style={styles.regular16}>
            {Strings.VERIFY_MOBILE_SEAMLESS_LOGIN}
          </Text>
        </View>
        <View style={[styles.center, { paddingVertical: hp(1) }]}>
          <Text style={styles.bold14}>{Strings.EMAIL}</Text>
          <Text style={styles.regular14}>{email}</Text>
          <View style={styles.rowCenter}>
            <img src={Z_SVGS.Verified} />
            <Text style={styles.regular12}>{Strings.VERIFIED}</Text>
          </View>
          <InputField
            label={Strings.MOBILE_NUMBER}
            prefix={Strings.MOBILE_PREFIX}
            initialValue={mobileNumber}
            validationRules={[valueRequired, mobileNumberValidate]}
            mask={{
              mask: MASK_PATTERN,
            }}
            maxLength={10}
            onChangeText={(value) => {
              setMobileNumber(value);
            }}
            onValidate={(isValid) => setIsValid(isValid)}
            autofocus={true}
            width={wp(20)}
          />
          <Text style={styles.regular12}>{Strings.OTP_STATEMENT}</Text>
        </View>
        <View style={[styles.center, { width: wp(20) }]}>
          <Text style={styles.error}>{error}</Text>
        </View>
      </View>
      <Button
        disabled={!isValid}
        variant={isValid ? 'gradient' : 'plain'}
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={colors.chineseWhite.primary}
        text={Strings.GENERATE_OTP}
        outerStyle={styles.buttonContainer}
        textStyle={[
          styles.buttonText,
          {
            color: isValid ? colors.white.color : colors.gray.primary,
          },
        ]}
        onPress={onSubmit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    paddingVertical: hp(3),
    paddingHorizontal: wp(5),
    backgroundColor: colors.white.color,
    alignSelf: 'center',
    borderRadius: 22,
  },
  container: { flex: 1, justifyContent: 'space-between', alignItems: 'center' },
  center: { alignItems: 'center', paddingVertical: hp(2) },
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
    color: colors.gray.primary,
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
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
  },
  buttonContainer: { paddingTop: hp(2) },
  error: {
    fontSize: 14,
    color: colors.venetianRed.color,
    ...fontConfig.default.segoeBold,
    textAlign: 'center',
    lineHeight: 16,
    paddingVertical: hp(1),
  },
  brandLogo: {
    // maxWidth: 180,
    height: 'auto',
    width: '15vw',
  },
});

export default AddMobileForm;
