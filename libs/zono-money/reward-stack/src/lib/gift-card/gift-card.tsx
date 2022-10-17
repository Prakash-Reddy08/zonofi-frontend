import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  ProgressBar,
  ProgressBarVariant,
  SvgAsset,
  SVGS,
  ZCard,
} from '@zonofi/zono-money-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import { Item } from '@zonofi/zono-money-store';
import React from 'react';
import { StyleSheet, Text, View, Image, ImageBackground } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export enum GiftCardVarients {
  simple = 'simple',
  image = 'image',
}
/* eslint-disable-next-line */
export interface GiftCardProps {
  item: Item;
  variant: 'simple' | 'image' | '';
}

export const GiftCard: React.FC<GiftCardProps> = ({ item, variant }) => {
  const getMedia = (item: Item) => {
    // dont have slider right now and so considering first by default
    const media = item.asset[0];
    return media;
  };

  const media = getMedia(item);

  switch (variant) {
    case GiftCardVarients.simple:
      return (
        <ZCard style={styles.cardStyleSimple}>
          <View style={styles.logoStyle}>
            <SvgAsset
              SVGComponent={SVGS.ZonoFiSmallLogo}
              height={50}
              width={100}
            />
          </View>
          <View style={styles.containerSimple}>
            <Image
              source={{ uri: media?.source }}
              style={styles.imageStyle}
              resizeMode={'contain'}
            />
            <Text style={styles.nameStyleSimple}>{item.name}</Text>
            <Text style={styles.offerStyleSimple}>
              {Strings.MRP} {item.offerPrice} - {Strings.BUY_WITH}{' '}
              <SvgAsset SVGComponent={SVGS.ZonoCoin} height={14} width={14} />{' '}
              {item.pointValue}
            </Text>
            <Button
              variant={ButtonVariants.color_filled_action}
              text={item.buttonText || 'KNOW MORE'}
              onPress={() => void {}}
              fontSize={14}
              style={styles.buttonStyleSimple}
            />
            <ProgressBar
              variant={ProgressBarVariant.color_filled}
              color={colors.rewardDarkBlue.color}
              progress={`${item.eligibilityPercentage}%`}
            />
            <Text style={styles.coinTextStyleSimple}>
              {Strings.NEED}{' '}
              <SvgAsset SVGComponent={SVGS.ZonoCoin} height={10} width={10} />{' '}
              {item.eligibilityCoins} {Strings.GET_REWARD}
            </Text>
          </View>
        </ZCard>
      );
    case GiftCardVarients.image:
      return (
        <ZCard style={styles.cardStyleImage}>
          <ImageBackground
            source={{ uri: media?.source }}
            style={styles.imageBackgroundStyle}
            resizeMode={'stretch'}
          >
            <Text style={styles.nameStyleImage}>{item.name}</Text>
            <Text style={styles.offerStyleImage}>{item.shortDescription}</Text>
            <Button
              variant={ButtonVariants.color_filled_action}
              text={item.buttonText || 'VIEW DETAILS'}
              onPress={() => void {}}
              fontSize={10}
              style={styles.buttonStyleImage}
            />
          </ImageBackground>
          <View style={{ alignItems: 'center', paddingTop: hp(2) }}>
            <Text style={styles.coinTextStyleImage}>
              {Strings.NEED}{' '}
              <SvgAsset SVGComponent={SVGS.ZonoCoin} height={14} width={14} />{' '}
              {item.eligibilityCoins} {Strings.GET_REWARD}
            </Text>
            <ProgressBar
              variant={ProgressBarVariant.gradient_filled}
              progress={`${item.eligibilityPercentage}%`}
              gradientColors={[
                colors.textLinearGradientColor.firstColor,
                colors.textLinearGradientColor.secondColor,
                colors.textLinearGradientColor.thirdColor,
              ]}
            />
          </View>
        </ZCard>
      );
    default:
      return null;
  }
};

const styles = StyleSheet.create({
  cardStyleSimple: {
    backgroundColor: colors.cardBackgrounds.lightBlue,
    borderRadius: 10,
    width: wp(90),
    paddingVertical: hp(1),
    marginTop: hp(2),
  },
  logoStyle: { alignItems: 'flex-end' },
  containerSimple: { alignItems: 'center' },
  imageStyle: { height: hp(25), width: wp(50) },
  nameStyleSimple: {
    fontSize: 24,
    color: colors.rewardDarkBlue.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    paddingTop: hp(1),
  },
  offerStyleSimple: {
    fontSize: 14,
    color: colors.rewardDarkBlue.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    paddingVertical: hp(1),
  },
  buttonStyleSimple: { paddingHorizontal: wp(6), paddingVertical: hp(2) },
  coinTextStyleSimple: {
    color: colors.rewardDarkBlue.color,
    opacity: 0.8,
    fontSize: 10,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
  cardStyleImage: {
    backgroundColor: colors.cardBackgrounds.grey,
    borderRadius: 10,
    width: wp(90),
    paddingBottom: hp(1),
    marginTop: hp(2),
  },
  imageBackgroundStyle: {
    height: hp(30),
    width: wp(90),
    borderRadius: 10,
    paddingLeft: wp(25),
    paddingRight: wp(5),
    paddingTop: hp(3),
    alignItems: 'center',
  },
  nameStyleImage: {
    color: colors.zonoWhite.color,
    fontSize: 24,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
  },
  offerStyleImage: {
    color: colors.rewardLightGrey.color,
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    lineHeight: 17,
    textAlign: 'center',
  },
  buttonStyleImage: {
    paddingHorizontal: wp(6),
    paddingVertical: hp(2),
    marginTop: hp(1),
  },
  coinTextStyleImage: {
    color: colors.zonoWhite.color,
    fontSize: 14,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    lineHeight: 18,
  },
});

export default GiftCard;
