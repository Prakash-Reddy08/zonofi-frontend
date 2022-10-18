import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  SvgAsset,
  SVGS,
} from '@zonofi/zono-money-design-system';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useNavigate, useParams } from 'react-router-dom';
import { Strings, WEBROUTES } from '@zonofi/zono-money-helpers';
import LinearGradient from 'react-native-linear-gradient';

export const ErrorScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ alignItems: 'center', height: hp('100%') }}
    >
      <View style={styles.imgStyle}>
        <SvgAsset
          SVGComponent={SVGS.ErrorScreenImage}
          height={hp(28)}
          width={wp(55)}
        />
      </View>
      <Text style={styles.errorStyle}>{Strings.ERRORSCREEN}</Text>
      <Text style={styles.errorTextStyle}>{Strings.ERRORSCREEN_TEXT}</Text>
      <Button
        text={Strings.GO_BACK}
        variant={ButtonVariants.gradient_filled_action}
        gradientColors={[
          colors.teritiaryButtonBackgroundColor.firstcolor,
          colors.teritiaryButtonBackgroundColor.secondcolor,
        ]}
        onPress={() => {
          navigate(WEBROUTES.VENDOR_SCREEN);
        }}
        style={{
          marginBottom: hp(2),
          marginTop: hp(10),
          width: wp('90%'),
          alignItems: 'center',
          alignContent: 'center',
        }}
      />
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  errorStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 20,
    color: colors.zonoWhite.color,
    marginTop: hp(2),
    marginBottom: hp(2),
    textAlign: 'center',
    width: wp(50),
  },
  errorTextStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoWhite.color,
    paddingLeft: wp(2.7),
    textAlign: 'center',
    width: wp(83),
  },
  errorTextNextStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoWhite.color,
  },
  errorTextLastStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoWhite.color,
    marginBottom: hp(25),
    paddingLeft: wp(1),
  },
  imgStyle: {
    marginTop: hp(20),
  },
});
