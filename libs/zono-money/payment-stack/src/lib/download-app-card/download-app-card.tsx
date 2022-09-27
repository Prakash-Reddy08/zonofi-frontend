import {
  ButtonVariants,
  colors,
  ZCard,
  fontConfig,
  SVGS,
  SvgAsset,
} from '@zonofi/zono-money-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '@zonofi/zono-money-design-system';

/* eslint-disable-next-line */
export enum CardVariant {
  withdownload_button = 'withdownload_button',
}

export interface DownloadCardProps {
  coinsReceived?: number;
  variant?: 'withdownload_button';
}

// eslint-disable-next-line no-empty-pattern
export const DownloadCard: React.FC<DownloadCardProps> = ({
  coinsReceived,
  variant,
}) => {
  switch (variant) {
    case CardVariant.withdownload_button:
      return (
        <ZCard style={styles.outerCardStyle}>
          <View style={{ alignItems: 'center' }}>
            <Text style={styles.lotMoreStyle}>{Strings.LOT_MORE}</Text>
          </View>
          <ZCard style={styles.variantcardStyle}>
            <View style={styles.outspacingStyle}>
              <View style={[styles.coinAlignmentStyle, styles.variantStyle]}>
                <Text style={styles.cashStyle}>{coinsReceived}</Text>
                <Text style={styles.getMoreStyle}>{Strings.GET_MORE}</Text>
              </View>
            </View>
            <View style={styles.spacingStyle}>
              <Button
                variant={ButtonVariants.color_filled_action}
                text={Strings.DOWNLOAD_APP.toLocaleUpperCase()}
                onPress={() => {}}
                style={styles.downloadButtonStyle}
                textStyle={{
                  fontSize: 14,
                  fontFamily: fontConfig.default.mulishBold.fontFamily,
                  fontWeight: fontConfig.default.mulishBold.fontWeight,
                }}
              />
            </View>
          </ZCard>
        </ZCard>
      );
    default:
      return (
        <ZCard style={styles.cardStyle}>
          <View style={styles.outspacingStyle}>
            <View style={styles.coinAlignmentStyle}>
              <Text style={styles.cashStyle}>
                <SvgAsset SVGComponent={SVGS.ZonoCoin} height={30} width={30} />
                {coinsReceived}
              </Text>
            </View>
            <Text style={styles.coinsAddedStyle}>{Strings.COINS_ADDED}</Text>
          </View>
        </ZCard>
      );
  }
};

const styles = StyleSheet.create({
  cardStyle: {
    width: wp('90%'),
    marginBottom: wp('2%'),
    backgroundColor: colors.cardBackgrounds.navyblue,
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('1.5%'),
    borderRadius: 10,
    marginTop: wp(4),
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
    width: wp('72%'),
    alignSelf: 'center',
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('2%'),
    borderRadius: 10,
  },
  coinAlignmentStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  getMoreStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    width: wp(40),
    justifyContent: 'flex-end',
    marginLeft: wp(2),
  },
  variantStyle: {
    marginLeft: wp(18),
  },
  outerCardStyle: {
    width: wp('90%'),
    marginTop: wp('3%'),
    backgroundColor: colors.cardBackgrounds.violet,
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('1.5%'),
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: wp('2%'),
  },
  variantcardStyle: {
    width: wp('82%'),
    marginTop: wp('3%'),
    backgroundColor: colors.downloadCardColor.color,
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('1.5%'),
    borderRadius: 10,
  },
  lotMoreStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    width: wp(70),
    textAlign: 'center',
  },
});
