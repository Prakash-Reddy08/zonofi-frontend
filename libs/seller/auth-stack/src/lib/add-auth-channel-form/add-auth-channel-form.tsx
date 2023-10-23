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
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useLocation } from 'react-router-dom';

export const AddAuthChannelForm: React.FC<any> = () => {
  const [empty, setEmpty] = useState(true);
  const [isValid, setIsValid] = useState(false);
  const [value, setValue] = useState('');
  const location = useLocation();

  //   const isPhoneAvailable = location.state.isPhoneAvailable;
  //   const isEmailAvailable = location.state.isEmailAvailable;

  const isPhoneAvailable = false;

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
              {Strings.MFA_CHANNEL_NOT_ADDED}
            </Text>
            <Text
              style={[
                styles.regular16,
                styles.textCenter,
                { flexWrap: 'wrap', paddingTop: hp(2) },
              ]}
            >
              {Strings.MFA_CHANNEL_MANDATORY}
            </Text>
          </View>
        </View>

        <View style={styles.codeFieldArea}>
          {isPhoneAvailable ? (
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
});
