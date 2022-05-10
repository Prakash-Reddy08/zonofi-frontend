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
import { getZcoins, Strings } from '@zonofi/helpers';
import { useSelector } from 'react-redux';
import { getPayentDetails } from '@zonofi/store';

/* eslint-disable-next-line */
export interface PaymentInfoCardsProps {}

export const PaymentInfoCards: React.FC<PaymentInfoCardsProps> = ({}) => {

  //@ts-ignore
  const paymentData = useSelector((state) => getPayentDetails(state));

  const info = [
    {
      message: (
        <Text style={styles.textStyle}>
          {`Earn ${ !isNaN(paymentData.amountToPay) ? getZcoins(paymentData.amountToPay).toString() : 0} `}
          <SvgAsset SVGComponent={SVGS.ZonoCoin} height={14} width={14}/> {' '}
          {Strings.REWARDS_MSG}
        </Text>
      ),
      progressBar: false,
    },
    {
      message: (
        <Text style={styles.textStyle}>
          {Strings.RUPEE_SIGN} 10 {Strings.CASH_BACK}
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
            {item.message}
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
    marginVertical: hp(5),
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
