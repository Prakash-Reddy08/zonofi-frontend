import {
  ButtonVariants,
  colors,
  ZCard,
  fontConfig,
  GradientText,
  SVGS,
} from '@zonofi/design-system';
import { isWeb, Strings } from '@zonofi/helpers';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Button } from '@zonofi/design-system';

/* eslint-disable-next-line */

export interface DownloadCardProps {}

export const DownloadCard: React.FC<DownloadCardProps> = ({}) => {
  return (
    <View style={styles.container}>
      <ZCard style={styles.cardStyle}>
        <View style={styles.outspacingStyle}>
          <Text style={styles.cashStyle}>500</Text>
          <Text style={styles.coinsAddedStyle}>{Strings.COINS_ADDED}</Text>
        </View>
        <View style={styles.spacingStyle}>
          <Button
            variant={ButtonVariants.color_filled_action}
            text={Strings.DOWNLOAD_APP.toLocaleUpperCase()}
            onPress={() => console.log('Download App')}
            style={styles.downloadButtonStyle}
            textStyle={styles.downloadButtonTextStyle}
          />
        </View>
      </ZCard>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: wp('90%'),
    marginTop: wp('3%'),
  },
  cardStyle: {
    backgroundColor: colors.downloadCardColor.color,
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('1.5%'),
    borderRadius: 10,
  },
  outspacingStyle: { paddingTop: hp('0%') },
  spacingStyle: {
    paddingTop: hp('4%'),
  },
  cashStyle: {
    fontSize: 36,
    alignSelf: 'center',
    color: colors.downloadCardColor.cashColor,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
  },
  coinsAddedStyle: {
    fontSize: 18,
    alignSelf: 'center',
    color: colors.downloadCardColor.cashColor,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
  downloadButtonStyle: {
    color: colors.downloadCardColor.buttonColor,
    width: wp('45%'),
    alignSelf: 'center',
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('2%'),
    borderRadius: 5,
  },
  downloadButtonTextStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.mulishBold.fontFamily,
    fontWeight: fontConfig.default.mulishBold.fontWeight,
  },
});
