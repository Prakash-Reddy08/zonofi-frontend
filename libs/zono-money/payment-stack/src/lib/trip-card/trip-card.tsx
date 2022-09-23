import {
  colors,
  ZCard,
  fontConfig,
  ProgressBar,
  ProgressBarVariant,
} from '@zonofi/zono-money-design-system';
import { isWeb, Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, Image } from 'react-native';

/* eslint-disable-next-line */

export interface TripCardProps {}

export const TripCard: React.FC<TripCardProps> = ({}) => {
  return (
    <View style={styles.container}>
      <ZCard style={styles.cardStyle}>
        <View style={styles.imgStyle}>
          {isWeb() ? (
            <Image
              source={{
                uri: 'https://zono-media-public-stage.s3.ap-south-1.amazonaws.com/zonofi/campaign/Rectangle+104%403x.png',
              }}
              style={styles.webImgStyle}
            />
          ) : (
            //@ts-ignore
            <Image
              source={{
                uri: 'https://zono-media-public.s3.ap-south-1.amazonaws.com/zonofi/campaign/Rectangle+104%403x.png',
              }}
              style={styles.mobImgStyle}
            />
          )}
        </View>
        <View style={styles.progressbarStyle}>
          <Text style={styles.textStyle}>
            {' '}
            {Strings.YOU_ARE} {Strings.TRIP}
          </Text>
          <ProgressBar
            gradientColors={[
              colors.textLinearGradientColor.firstColor,
              colors.textLinearGradientColor.secondColor,
              colors.textLinearGradientColor.thirdColor,
            ]}
            progress={'50%'}
            variant={ProgressBarVariant.gradient_filled}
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
    paddingBottom: hp('1%'),
  },
  cardStyle: {
    backgroundColor: colors.lightvioletLineargradient.secondcolor,
    borderRadius: 22,
    paddingBottom: hp('3%'),
  },
  textStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    lineHeight: 18,
    paddingVertical: hp('1%'),
  },
  imgStyle: {
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  progressbarStyle: {
    paddingLeft: wp('5%'),
    paddingRight: wp('5%'),
  },
  webImgStyle: { width: wp('90%'), height: hp('25%'), borderRadius: 10 },
  mobImgStyle: { width: wp('90%'), height: hp('26%'), borderRadius: 10 },
});
