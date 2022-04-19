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

// eslint-disable-next-line no-empty-pattern
export const DownloadCard: React.FC<DownloadCardProps> = ({}) => {
  return (
    <ZCard style={styles.cardStyle}>
      <View style={styles.outspacingStyle}>
        <View style={styles.coinAlignmentStyle}>
          <Text style={styles.cashStyle}>
            {isWeb() ? (
              <img
                src={SVGS.ZonoCoin}
                height={30}
                style={{ marginRight: wp('0.3') }}
              />
            ) : (
              <View style={styles.coinStyle}>
                <SVGS.ZonoCoin height={30} width={30} />
              </View>
            )}
            500
          </Text>
        </View>
        <Text style={styles.coinsAddedStyle}>{Strings.COINS_ADDED}</Text>
      </View>
      <View style={styles.spacingStyle}>
        <Button
          variant={ButtonVariants.color_filled_action}
          text={Strings.DOWNLOAD_APP.toLocaleUpperCase()}
          onPress={() => console.log('Download App')}
          style={styles.downloadButtonStyle}
          textStyle={{
            fontSize: 14,
            fontFamily: fontConfig.default.mulishBold.fontFamily,
            fontWeight: fontConfig.default.mulishBold.fontWeight,
          }}
        />
      </View>
    </ZCard>
  );
};

const styles = StyleSheet.create({
  cardStyle: {
    width: wp('90%'),
    marginTop: wp('3%'),
    backgroundColor: colors.downloadCardColor.color,
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('1.5%'),
    borderRadius: 10,
  },
  outspacingStyle: { paddingTop: hp('0%') },
  spacingStyle: {
    paddingTop: hp('2%'),
  },
  cashStyle: {
    fontSize: 36,
    alignSelf: 'center',
    color: colors.downloadCardColor.cashColor,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    lineHeight: 36,
  },
  coinsAddedStyle: {
    fontSize: 18,
    alignSelf: 'center',
    color: colors.downloadCardColor.cashColor,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
  downloadButtonStyle: {
    backgroundColor: colors.downloadCardColor.buttonColor,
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
  coinAlignmentStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  coinStyle: { paddingRight: wp('1%'), lineHeight: 36, paddingTop: hp('1%') },
});
