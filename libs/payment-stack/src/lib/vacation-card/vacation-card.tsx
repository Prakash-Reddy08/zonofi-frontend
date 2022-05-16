import {
  colors,
  ZCard,
  fontConfig,
  ProgressBar,
  ProgressBarVariant,
  ZCardVariant,
  PNGS,
} from '@zonofi/design-system';
import { isWeb, Strings } from '@zonofi/helpers';
import React from 'react';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { View, Text, StyleSheet, Image } from 'react-native';

/* eslint-disable-next-line */

export interface VacationCardProps {}

export const VacationCard: React.FC<VacationCardProps> = ({}) => {
  return (
    <View style={styles.container}>
      <ZCard
        variant={ZCardVariant.image}
        style={styles.cardStyle}
        imgSrc={PNGS.Offer1}
        imgStyle={[
          {
            opacity: 0.2,
            borderRadius: 10,
            height:hp(25)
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
    borderRadius: 10,
    height:hp(25),
    backgroundColor: colors.zonoBlack.opacity80,
  },
  textStyle: {
    fontSize: 26,
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    textAlign:'center',
    marginTop:hp(10)
  },
});
