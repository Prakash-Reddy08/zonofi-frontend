import React from 'react';
import {
  ZCard,
  colors,
  fontConfig,
  SvgAsset,
  SVGS,
} from '@zonofi/design-system';
import { Text, StyleSheet, View } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { getZcoins, isWeb, Strings } from '@zonofi/helpers';
import { useSelector } from 'react-redux';
import { getPayentDetails } from '@zonofi/store';

/* eslint-disable-next-line */
export interface PaymentInfoCardsProps {
  triggerNavigation?: () => void;
}
export const PaymentInfoCards: React.FC<PaymentInfoCardsProps> = ({
  triggerNavigation,
}) => {
  //@ts-ignore
  const paymentData = useSelector((state) => getPayentDetails(state));

  console.log(paymentData, 'PPPPPP')
  return (
    <ZCard style={styles.outerContainer}>
      <ZCard
        style={styles.imgContainer}
        trigger={() => triggerNavigation && triggerNavigation()}
      >
        <SvgAsset
          SVGComponent={SVGS.ZCoinBackground}
          height={hp(10)}
          width={wp(20)}
          style={styles.imageStyle}
          styleWeb={{ top: 0, right: 0, position: 'absolute', opacity: 0.5 }}
        />
        <View
          style={{
            paddingVertical: hp(1.5),
            paddingHorizontal: wp(4),
            flexDirection: 'row',
          }}
        >
          <Text
            style={[
              {
                fontSize: isWeb() ? 16 : 18,
              },
              styles.textStyle,
            ]}
          >
            {Strings.OFFERS_MSG.slice(0, 5)}
            <SvgAsset SVGComponent={SVGS.ZonoCoin} height={18} width={18} />
            {` ${
              !isNaN(paymentData.amountToPay)
                ? getZcoins(paymentData.amountToPay)
                : 0
            }${Strings.OFFERS_MSG.slice(4)}`}
          </Text>
        </View>
      </ZCard>
      <ZCard style={styles.innerContainer}>
        <Text style={[{ fontSize: 14 }, styles.textStyle]}>
          {Strings.CASHBACK_MSG.replace('?', Strings.RUPEE_SIGN)}
        </Text>
      </ZCard>
    </ZCard>
  );
};

const styles = StyleSheet.create({
  textStyle: {
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    paddingVertical: hp('1%'),
  },
  outerContainer: {
    backgroundColor: colors.cardBackgrounds.grey,
    margin: 0,
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('2%'),
    width: wp('90%'),
    borderRadius: 10,
    marginTop: isWeb() ? hp(10) : hp(7),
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
    backgroundColor: colors.cardBackgrounds.grey40Opacity,
  },
  imgContainer: {
    marginHorizontal: wp('2%'),
    margin: 0,
    borderRadius: 10,
    width: wp('85%'),
    alignSelf: 'center',
    marginVertical: hp('1%'),
    backgroundColor: colors.zonoBlack.opacity80,
  },
  imageStyle: { top: 0, right: 0, position: 'absolute', opacity: 0.75 },
});

export default PaymentInfoCards;
