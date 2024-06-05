import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  Button,
  Environment,
  InputField,
  SHARED_SVGS,
  ThemeContext,
  colors,
  fontConfig,
  gstinValidate,
  valueRequired,
} from '@zonofi/shared';
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-easy-icon';
import { getConfigValue } from '@zonofi/common';

/* eslint-disable-next-line */
export interface GstValidationFormProps {
  goBack: () => void;
  navigate: () => void;
}

export const GstValidationForm: React.FC<GstValidationFormProps> = ({
  navigate,
  goBack,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [value, setValue] = useState('');
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  return (
    <View style={styles.outerContainer}>
      <TouchableOpacity style={styles.rowCenter} onPress={goBack}>
        <Icon
          type="entypo"
          name="chevron-thin-left"
          size={18}
          color={colors.eerieBlack.teritiary}
          style={{ marginRight: 8 }}
        />
        <Text style={styles.regular18}>Back</Text>
      </TouchableOpacity>
      <View style={styles.container}>
        <View style={styles.center}>
          <img
            src={isPharmConnect ? SHARED_SVGS.brandLogo : Z_SVGS.ZonoLogo}
            // @ts-ignore
            style={{
              ...styles.brandLogo,
              width: isPharmConnect ? '13vw' : '6vw',
            }}
            alt="logo"
          />
          {/* <img src={Z_SVGS.PharmarackVertical} alt="" /> */}
          <Text style={styles.regular16}>
            {'Get Real Time Information On Orders'}
          </Text>
        </View>
        <View style={styles.center}>
          <Text style={styles.bold20}>
            {'Let’s start with verifying your GST Number'}
          </Text>
        </View>
        <View style={styles.center}>
          <InputField
            label={'GSTIN'}
            initialValue={value}
            validationRules={[valueRequired, gstinValidate]}
            onValidate={(isValid, text) => {
              setValue(text);
            }}
            width={wp(20)}
            displayError={false}
          />
        </View>
      </View>
      <Button
        variant={'gradient'}
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={colors.chineseWhite.primary}
        text={'Fetch Details'}
        outerStyle={styles.buttonContainer}
        textStyle={[
          styles.buttonText,
          {
            color: colors.white.color,
          },
        ]}
        onPress={navigate}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    paddingVertical: hp(3),
    paddingHorizontal: wp(2),
    backgroundColor: colors.white.color,
    alignSelf: 'center',
    borderRadius: 22,
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: wp(3),
    marginTop: hp(-3),
  },
  center: {
    alignItems: 'center',
    paddingBottom: hp(1.5),
    paddingVertical: hp(3),
    width: '70%',
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  regular16: {
    fontSize: 16,
    lineHeight: 21,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
    paddingVertical: hp(1),
    textAlign: 'center',
  },
  regular18: {
    fontSize: 18,
    lineHeight: 25,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
  },
  bold20: {
    fontSize: 20,
    lineHeight: 26,
    ...fontConfig.default.segoeBold,
    color: colors.eerieBlack.teritiary,
    textAlign: 'center',
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
  },
  buttonContainer: {
    paddingTop: hp(5),
    paddingBottom: hp(3),
    marginHorizontal: wp(5),
  },
  brandLogo: {
    // maxWidth: 180,
    height: 'auto',
    // @ts-ignore
    width: '13vw',
  },
});

export default GstValidationForm;
