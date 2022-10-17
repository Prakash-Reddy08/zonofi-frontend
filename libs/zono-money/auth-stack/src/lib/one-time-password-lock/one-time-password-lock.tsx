import {
  Button,
  colors,
  fontConfig,
  SvgAsset,
  SVGS,
} from '@zonofi/zono-money-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface OneTimePasswordLockProps {
  goBack: () => void;
}

export const OneTimePasswordLock: React.FC<OneTimePasswordLockProps> = ({
  goBack,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <SvgAsset
          SVGComponent={SVGS.GetStarted}
          height={hp(30)}
          width={wp(48)}
        />
        <Text style={styles.headerText}>{Strings.OTP_ATTEMPTS}</Text>
        <Text style={styles.bodyText}>{Strings.ACCOUNT_HAS_LOCKED_20MINS}</Text>
      </View>
      <View style={styles.button}>
        <Button
          variant="gradient_filled_action"
          gradientColors={[
            colors.teritiaryButtonBackgroundColor.firstcolor,
            colors.teritiaryButtonBackgroundColor.secondcolor,
          ]}
          text={Strings.GO_BACK}
          onPress={() => {
            goBack();
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    paddingHorizontal: wp(12),
    justifyContent: 'space-between',
  },
  headerText: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 20,
    lineHeight: 36,
    color: colors.zonoWhite.color,
    // marginTop: hp(4),
  },
  bodyText: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    fontSize: 14,
    lineHeight: 23,
    color: colors.zonoWhite.color,
    textAlign: 'center',
  },
  textContainer: {
    alignItems: 'center',
    // marginTop: hp(5),
  },
  button: {
    marginBottom: hp(2),
    width: wp(90),
  },
});
