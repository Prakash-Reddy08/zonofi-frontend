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
} from '@zonofi/design-system';
import { Item } from '@zonofi/store';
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
    const media = item.media.find((x) => x?.isDefault === true);
    return media;
  };

  const media = getMedia(item);

  console.log(getMedia(item));

  switch (variant) {
    case GiftCardVarients.simple:
      return (
        <ZCard style={styles.cardStyleSimple}>
          <View style={styles.logoStyle}>
            <SvgAsset
              SVGComponent={SVGS.ZonoFiSmallLogo}
              height={16}
              width={32}
            />
          </View>
          <View style={{ alignItems: 'center' }}>
            <Image
              source={{ uri: media?.url }}
              style={{ height: hp(25), width: wp(80) }}
              resizeMode={'contain'}
            />
            <Text
              style={{
                fontSize: 24,
                color: '#1D204A',
                fontFamily: fontConfig.default.circularStdBold.fontFamily,
                fontWeight: fontConfig.default.circularStdBold.fontWeight,
                paddingTop: hp(1),
              }}
            >
              {item.name}
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: '#1D204A',
                fontFamily: fontConfig.default.circularStdBold.fontFamily,
                fontWeight: fontConfig.default.circularStdBold.fontWeight,
                paddingVertical: hp(1),
              }}
            >
              MRP Rs. {item.offerPrice} - Buy with {item.pointValue}
            </Text>
            <Button
              variant={ButtonVariants.color_filled_action}
              text={item.buttonText.toLocaleUpperCase()}
              onPress={() => void {}}
              fontSize={14}
              style={{ paddingHorizontal: wp(6), paddingVertical: hp(2) }}
            />
            <ProgressBar
              variant={ProgressBarVariant.color_filled}
              color="#1C204A"
              progress={`${item.eligibilityPercentage}%`}
            />
            <Text
              style={{
                color: '#1D204A',
                opacity: 0.8,
                fontSize: 10,
                fontFamily: fontConfig.default.circularStdRegular.fontFamily,
                fontWeight: fontConfig.default.circularStdRegular.fontWeight,
              }}
            >
              Need {item.eligibilityCoins} to get this reward
            </Text>
          </View>
        </ZCard>
      );
    case GiftCardVarients.image:
      return (
        <ZCard
          style={{
            backgroundColor: '#232630',
            borderRadius: 10,
            width: wp(90),
            paddingBottom: hp(1),
            marginTop: hp(2),
          }}
        >
          <ImageBackground
            source={{ uri: media?.url }}
            style={{
              height: hp(30),
              width: wp(90),
              borderRadius: 10,
              paddingLeft: wp(25),
              paddingRight: wp(5),
              paddingTop: hp(3),
              alignItems: 'center',
            }}
            resizeMode={'stretch'}
          >
            <Text
              style={{
                color: colors.zonoWhite.color,
                fontSize: 24,
                fontFamily: fontConfig.default.circularStdBold.fontFamily,
                fontWeight: fontConfig.default.circularStdBold.fontWeight,
              }}
            >
              {item.name}
            </Text>
            <Text
              style={{
                color: '#D5CCCC',
                fontSize: 12,
                fontFamily: fontConfig.default.circularStdRegular.fontFamily,
                fontWeight: fontConfig.default.circularStdRegular.fontWeight,
                lineHeight: 17,
                textAlign: 'center',
              }}
            >
              {item.shortDescription}
            </Text>
            <Button
              variant={ButtonVariants.color_filled_action}
              text={item.buttonText.toLocaleUpperCase()}
              onPress={() => void {}}
              fontSize={10}
              style={{
                paddingHorizontal: wp(6),
                paddingVertical: hp(2),
                marginTop: hp(1),
              }}
            />
          </ImageBackground>
          <View style={{ alignItems: 'center', paddingTop: hp(2) }}>
            <Text
              style={{
                color: colors.zonoWhite.color,
                fontSize: 14,
                fontFamily: fontConfig.default.circularStdRegular.fontFamily,
                fontWeight: fontConfig.default.circularStdRegular.fontWeight,
                lineHeight: 18,
              }}
            >
              Need {item.eligibilityCoins} to get this reward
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
    backgroundColor: '#A7E0FF',
    borderRadius: 10,
    width: wp(90),
    paddingVertical: hp(1),
    marginTop: hp(2),
  },
  logoStyle: { alignItems: 'flex-end', marginHorizontal: wp(3) },
});

export default GiftCard;
