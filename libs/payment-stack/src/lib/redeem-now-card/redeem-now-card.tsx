import {
  ButtonVariants,
  colors,
  ZCard,
  fontConfig,
  GradientText,
  SVGS,
  SvgAsset,
} from '@zonofi/design-system';
import { isWeb, Strings } from '@zonofi/helpers';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, Linking } from 'react-native';
import { Button } from '@zonofi/design-system';
import LinearGradient from 'react-native-linear-gradient';

/* eslint-disable-next-line */
export interface RedeemNowCardProps {
  coinsReceived? : number;
  navigateToHomeScreen: () => void ;
}

// eslint-disable-next-line no-empty-pattern
export const RedeemNowCard: React.FC<RedeemNowCardProps> = (
  {
    navigateToHomeScreen,
    coinsReceived,
  }
) => {
  return (
    <LinearGradient
      colors={[
        colors.redeemcardColors.secondColor,
        colors.redeemcardColors.firstColor,
      ]}
      start={{ x: 0, y: 1 }}
      end={{ x: 1, y: 1 }}
      style={styles.cardStyle}
    >
      <View style={styles.coinAlignmentStyle}>
        <SvgAsset
          SVGComponent={SVGS.ZonoCoin}
          height={hp(4.5)}
          width={wp(4.5)}
        />
      <Text style={styles.coinsAddedStyle}>{Strings.COINS_ADDED}</Text>
        {/* <Text style={styles.cashStyle}>{coinsReceived}</Text> */}
      </View>
      <Text style={[styles.redeemNowAddedStyle,styles.spacingStyle]}>
        {Strings.REDEEM_NOW_OFFERS}
      </Text>
      <Text style={[styles.redeemNowAddedStyle,styles.redeemStyle]}>
        {Strings.REDEEM_NOW_MORE}
      </Text>
      <View style={styles.spacingStyle}>
        <Button
          variant={ButtonVariants.color_filled_action}
          // text={isWeb() ? Strings.DOWNLOAD_APP:Strings.REDEEM_NOW}
          text={Strings.EXPLORE_OFFERS}
          onPress={isWeb() ? () =>
            Linking.openURL('https://install.appcenter.ms/orgs/zono-tradetech/apps/zonofi/distribution_groups/internal')
          :navigateToHomeScreen}
          style={styles.redeemNowButtonStyle}
          textStyle={{
            fontSize: 14,
            fontFamily: fontConfig.default.mulishBold.fontFamily,
            fontWeight: fontConfig.default.mulishBold.fontWeight,
          }}
        />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  cardStyle: {
    alignItems: 'center',
    width: wp('90%'),
    marginTop: wp('3%'),
    paddingVertical: hp('1.5%'),
    paddingHorizontal: wp('2%'),
    borderRadius: 10,
  },
  spacingStyle: {
    paddingTop: hp('2%'),
  },
  cashStyle: {
    fontSize: 36,
    alignSelf: 'center',
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
  },
  coinsAddedStyle: {
    fontSize: 18,
    alignSelf: 'center',
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
  redeemNowButtonStyle: {
    backgroundColor: colors.downloadCardColor.buttonColor,
    width: wp('80%'),
    alignSelf: 'center',
    paddingVertical: hp('2%'),
    paddingHorizontal: wp('2%'),
    borderRadius: 10,
  },
  redeemNowButtonTextStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.mulishBold.fontFamily,
    fontWeight: fontConfig.default.mulishBold.fontWeight,
  },
  coinAlignmentStyle: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  redeemNowAddedStyle: {
    fontSize: 18,
    alignSelf: 'center',
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    width:wp(70)
  },
  redeemStyle:{
    width:wp(40),
    alignSelf: 'center',
  }
});
