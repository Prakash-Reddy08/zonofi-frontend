import React from 'react';
import { ZCard, colors, fontConfig, ProgressBar } from '@zonofi/design-system';
import { Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface PaymentInfoCardsProps {
  info: {
    message: string;
    progressBar?: boolean;
  }[];
  style?: StyleProp<ViewStyle>;
}

export const PaymentInfoCards: React.FC<PaymentInfoCardsProps> = ({
  info,
  style,
}) => {
  return (
    <ZCard style={[styles.outerContainer, style]}>
      {info.map((item, index) => {
        return (
          <ZCard
            style={
              item.progressBar
                ? styles.innerContainerProgress
                : styles.innerContainer
            }
            // style={
            //   item.progressBar
            //     ? styles.innerContainer
            //     : styles.innerContainerProgress
            // }
            key={index}
          >
            <Text style={styles.textStyle}>{item.message}</Text>
            {item.progressBar && (
              <ProgressBar
                colors={[
                  colors.textLinearGradientColor.firstColor,
                  colors.textLinearGradientColor.secondColor,
                  colors.textLinearGradientColor.thirdColor,
                ]}
                progress={'50%'}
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
  // outerContainer: {
  //   backgroundColor: colors.cardBackgrounds.grey,
  //   margin: 0,
  //   paddingHorizontal: wp('3%'),
  //   // paddingHorizontal:'2%',
  //   marginTop: hp('5%'),
  //   paddingVertical: hp('2%'),
  //   borderColor: 'transparent',
  //   marginHorizontal: wp('2%'),
  //   width:wp('90%')
  // },
  // innerContainer: {
  //   backgroundColor: colors.cardBackgrounds.grey40Opacity,
  //   marginHorizontal: wp('0%'),
  //   margin: 0,
  //   paddingHorizontal: wp('1%'),
  //   borderWidth:0,
  //   borderColor: colors.cardBackgrounds.grey40Opacity,
  //   paddingVertical: hp('2%'),
  // },
  // innerContainerProgress: {
  //   backgroundColor: colors.cardBackgrounds.darkerGrey,
  //   marginHorizontal: 1,
  //   margin: 0,
  //   paddingHorizontal: wp('1%'),
  //   borderColor: colors.cardBackgrounds.darkerGrey,
  //   borderWidth:0,
  //   marginBottom: hp('2%'),
  //   paddingVertical: hp('2%'),
  // },
  outerContainer: {
    backgroundColor: colors.cardBackgrounds.grey,
    margin: 0,
    paddingHorizontal: wp('3%'),
    paddingVertical: hp('3%'),
    width:wp('90%'),
    marginTop: hp('5%'),
    borderWidth:0,
  },
  innerContainer: {
    backgroundColor: colors.cardBackgrounds.grey40Opacity,
    marginHorizontal: wp('1%'),
    margin: 0,
    paddingHorizontal: wp('3%'),
    borderWidth:0,
    paddingVertical: hp('2%'),
    
  },
  innerContainerProgress: {
    backgroundColor: colors.cardBackgrounds.darkerGrey,
    // marginHorizontal: 12,
    marginHorizontal:wp('1%'),
    margin: 0,
    paddingHorizontal: wp('3%'),
    borderWidth:0,
    marginBottom:hp('2%'),
    paddingVertical: hp('2%'),
    
  },
});

export default PaymentInfoCards;
