import {
  ButtonVariants,
  colors,
  ZCard,
  fontConfig,
  GradientText,
  SVGS,
  ShimmerPlaceHolder,
} from '@zonofi/design-system';
import { isWeb, Strings } from '@zonofi/helpers';
import React, { useState } from 'react';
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
  const [canViewCard, setCanViewCard] = useState(false);
  return (
    <ZCard style={styles.cardStyle}>
      <View style={styles.outspacingStyle}>
        <Text style={styles.cashStyle}>
          {/* <ShimmerPlaceHolder
            visible={canViewCard}
            shimmerStyle={styles.coinShimmerStyle}
          > */}
            <View style={styles.coinAlignmentStyle}>
              {isWeb() ? (
                <img
                  src={SVGS.ZonoCoin}
                  height={30}
                  style={{ marginRight: hp('0.3') }}
                />
              ) : (
                <SVGS.ZonoCoin />
              )}
            </View>
          {/* </ShimmerPlaceHolder>
          <ShimmerPlaceHolder
            visible={canViewCard}
            shimmerStyle={styles.cashShimmerStyle}
          > */}
            500
          {/* </ShimmerPlaceHolder> */}
        </Text>
        {/* <ShimmerPlaceHolder
          visible={canViewCard}
          shimmerStyle={styles.coinsAddedShimmerStyle}
        > */}
          <Text style={styles.coinsAddedStyle}>{Strings.COINS_ADDED}</Text>
        {/* </ShimmerPlaceHolder> */}
      </View>
      <View style={styles.spacingStyle}>
        {/* <ShimmerPlaceHolder
          visible={canViewCard}
          shimmerStyle={styles.buttonShimmerStyle}
        > */}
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
        {/* </ShimmerPlaceHolder> */}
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
    top: 2,
  },
  coinShimmerStyle: {
    width: wp('10%'),
    height: hp('4.5%'),
    borderRadius: 50,
    marginRight: wp('0.5%'),
  },
  cashShimmerStyle: {
    width: wp('20%'),
    height: hp('4.5%'),
    borderRadius: 20,
    marginRight: wp('0.5%'),
  },
  coinsAddedShimmerStyle: {
    width: wp('50%'),
    height: hp('2%'),
    borderRadius: 20,
    marginTop: hp('2%'),
    alignSelf: 'center',
  },
  buttonShimmerStyle: {
    width: wp('45%'),
    height: hp('5%'),
    borderRadius: 10,
    alignSelf:'center'
  },
});
