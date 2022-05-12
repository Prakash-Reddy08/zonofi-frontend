import React from 'react';
import {
  ZCard,
  colors,
  fontConfig,
  ProgressBar,
  ProgressBarVariant,
  SvgAsset,
  SVGS,
  ZCardVariant,
  PNGS,
} from '@zonofi/design-system';
import { Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { getZcoins, Strings } from '@zonofi/helpers';
import { useSelector } from 'react-redux';
import { getPayentDetails } from '@zonofi/store';

/* eslint-disable-next-line */
export interface PaymentInfoCardsProps {
  triggerNavigation?: () => void;
}
export const PaymentInfoCards: React.FC<PaymentInfoCardsProps> = ({
triggerNavigation

}) => {
  //@ts-ignore
  const paymentData = useSelector((state) => getPayentDetails(state));
  return (
    <ZCard style={styles.outerContainer}>
      <ZCard
        variant={ZCardVariant.image}
        style={styles.imgContainer}
        imgSrc={PNGS.ZCoinBackground}
        imgStyle={{ width: wp(35), marginLeft: wp(50), opacity: 0.2 }}
        imgCardStyle={{
          paddingHorizontal: wp(4),
          paddingVertical: hp(2),
        }}
        trigger={() => triggerNavigation && triggerNavigation()}
      >
        <Text
          style={[
            {
              fontSize: 18,
              marginLeft:wp(2.5),
            },
            styles.textStyle,
          ]}
        >
          {`${Strings.OFFERS_MSG.slice(0, 5)}${
            !isNaN(paymentData.amountToPay)
              ? getZcoins(paymentData.amountToPay)
              : 0
            } `}
            <SvgAsset SVGComponent={SVGS.ZonoCoin} height={18} width={18} />
          {Strings.OFFERS_MSG.slice(4)}
        </Text>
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
    marginTop: hp(10),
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
});

export default PaymentInfoCards;
