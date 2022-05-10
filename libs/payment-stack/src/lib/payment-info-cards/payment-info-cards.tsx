import React from 'react';
import {
  ZCard,
  colors,
  fontConfig,
  ProgressBar,
  ProgressBarVariant,
  SvgAsset,
  SVGS,
} from '@zonofi/design-system';
import { Text, StyleSheet } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { Strings } from '@zonofi/helpers';

/* eslint-disable-next-line */
export interface PaymentInfoCardsProps {}

export const PaymentInfoCards: React.FC<PaymentInfoCardsProps> = ({}) => {
  const info = [
    {
      message: (
        <Text>
          {Strings.WITH}{' '}
          <SvgAsset SVGComponent={SVGS.ZonoCoin} height={14} width={14} /> 500{' '}
          {Strings.COINS_NEAR} 10% {Strings.TRIP}
        </Text>
      ),
      progressBar: true,
    },
    {
      message: (
        <Text>
          {Strings.RUPEE_SIGN} 30 {Strings.CASH_BACK}
        </Text>
      ),
      progressBar: false,
    },
  ];

  return (
    <ZCard style={styles.outerContainer}>
      {info.map((item, index) => {
        return (
          <ZCard
            style={[
              styles.innerContainer,
              item.progressBar
                ? { backgroundColor: colors.cardBackgrounds.darkerGrey }
                : { backgroundColor: colors.cardBackgrounds.grey40Opacity },
            ]}
            key={index}
          >
            <Text style={styles.textStyle}>{item.message}</Text>
            {item.progressBar && (
              <ProgressBar
                gradientColors={[
                  colors.textLinearGradientColor.firstColor,
                  colors.textLinearGradientColor.secondColor,
                  colors.textLinearGradientColor.thirdColor,
                ]}
                progress={'50%'}
                variant={ProgressBarVariant.gradient_filled}
              />
            )}
          </ZCard>
        );
      })}
    </ZCard>
  );
};

const styles = StyleSheet.create({
  textStyle: {
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    lineHeight: 18,
    paddingVertical: hp('1%'),
  },
  outerContainer: {
    backgroundColor: colors.cardBackgrounds.grey,
    margin: 0,
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('2%'),
    width: wp('90%'),
    borderRadius: 10,
    // marginVertical: hp(5),
    marginTop:hp(7)
  },
  innerContainer: {
    marginHorizontal: wp('2%'),
    margin: 0,
    paddingHorizontal: wp('3%'),
    borderRadius: 10,
    width: wp('85%'),
    alignSelf: 'center',
    paddingVertical: hp('2%'),
    marginVertical: hp('1%'),
  },
});

export default PaymentInfoCards;
