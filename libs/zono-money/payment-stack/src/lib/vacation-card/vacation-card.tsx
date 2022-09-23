import {
  colors,
  ZCard,
  fontConfig,
  ZCardVariant,
  PNGS,
  SvgAsset,
  SVGS,
} from '@zonofi/zono-money-design-system';
import { isWeb, Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet } from 'react-native';

/* eslint-disable-next-line */

export interface VacationCardProps {}

export const VacationCard: React.FC<VacationCardProps> = ({}) => {
  return (
    <View style={styles.container}>
      {isWeb() ? (
        <ZCard
          variant={ZCardVariant.image}
          style={styles.cardStyle}
          imgSrc={SVGS.OfferCard}
          imgStyle={[
            {
              opacity: 0.2,
              borderRadius: 10,
              height: hp(26.2),
            },
          ]}
          imgCardStyle={{
            paddingHorizontal: wp(4),
            paddingTop: hp(7),
            paddingBottom: hp(3),
          }}
          imgMode={'cover'}
        >
          <Text style={styles.textStyle}>{Strings.VACATION_MSG}</Text>
        </ZCard>
      ) : (
        <ZCard style={styles.cardStyle}>
          <SvgAsset
            SVGComponent={SVGS.OfferCard}
            height={hp(26)}
            width={wp(90)}
            style={styles.imageStyle}
          />

          <Text style={[styles.textStyle, { marginTop: hp(15) }]}>
            {Strings.VACATION_MSG}
          </Text>
        </ZCard>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: wp('90%'),
  },
  cardStyle: {
    borderRadius: 10,
    height: hp(26.2),
    width: wp('90%'),
    backgroundColor: colors.zonoBlack.opacity80,
  },
  textStyle: {
    fontSize: 26,
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    textAlign: 'center',
    marginTop: hp(10),
  },
  imageStyle: {
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    position: 'absolute',
    height: hp(26),
    opacity: 0.35,
  },
});
