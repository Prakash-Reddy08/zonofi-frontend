import React from 'react';
import { ScrollView, StyleSheet, View, Text } from 'react-native';
import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  LinearBackgroundWrapper,
  SvgAsset,
  SVGS,
} from '@zonofi/design-system';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
// import { WEBROUTES } from '@zonofi/helpers';
import { useNavigate, useParams } from 'react-router-dom';
import { Strings } from '@zonofi/helpers';
import LinearGradient from 'react-native-linear-gradient';

export const ErrorScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <LinearGradient
      colors={[
        colors.blackLinearGradient.firstcolor,
        colors.blackLinearGradient.secondcolor,
      ]}
      style={{ alignItems: 'center', height: hp('100%'), marginBottom: hp(2) }}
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
      <Text style={styles.errorTextNextStyle}>
        {Strings.ERRORSCREEN_TEXT_NEXT}
      </Text>
      <Text style={styles.errorTextLastStyle}>{Strings.ERRORSCREEN_LAST}</Text>
      <Button
        text={Strings.GO_BACK}
        variant={ButtonVariants.gradient_filled_action}
        gradientColors={[
          colors.teritiaryButtonBackgroundColor.firstcolor,
          colors.teritiaryButtonBackgroundColor.secondcolor,
        ]}
        onPress={() => console.log('Pressed')}
        style={{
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
    marginBottom: hp(2),
  },
  errorTextStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    color: colors.zonoWhite.color,
    paddingLeft: wp(2.7),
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
    marginBottom: hp(20),
    paddingLeft: wp(1),
  },
  imgStyle: {
    marginTop: hp(20),
  },
});
