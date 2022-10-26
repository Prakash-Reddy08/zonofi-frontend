import { StatusVariants } from '@zonofi/seller-utilities';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
// import {
//   heightPercentageToDPBoundsViewPort as hvp,
//   widthPercentageToDPBoundsViewPort as wvp,
// } from '@zonofi/shared';
/* eslint-disable-next-line */
export interface TagProps {
  variant: StatusVariants;
  text: string;
}

interface TagColors {
  tagBackground: string;
  textColor: string;
}

export const Tag: React.FC<TagProps> = ({ variant, text }) => {
  const getColors = (type: string): TagColors => {
    switch (type) {
      case StatusVariants.ERROR:
        return {
          tagBackground: colors.venetianRed.opacity10,
          textColor: colors.venetianRed.color,
        };
      case StatusVariants.SUCCESS:
        return {
          tagBackground: colors.japaneseIndigo.primary,
          textColor: colors.munsellGreen.color,
        };
      case StatusVariants.WARNING:
        return {
          tagBackground: colors.indianYellow.opacity10,
          textColor: colors.titaniumYellow.color,
        };
      case StatusVariants.WAITING:
        return {
          tagBackground: colors.japaneseIndigo.secondary,
          textColor: colors.mayaBlue.color,
        };
      case StatusVariants.NEUTRAL:
        return {
          tagBackground: colors.manatee.opacity10,
          textColor: colors.manatee.color,
        };
      default:
        return {
          tagBackground: colors.transparent.color,
          textColor: colors.white.color,
        };
    }
  };

  const tagColors = getColors(variant);

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: tagColors.tagBackground,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: tagColors.textColor,
          },
        ]}
        numberOfLines={2}
        ellipsizeMode="tail"
      >
        {text.toLocaleUpperCase()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // paddingVertical: hvp(1),
    paddingVertical: hp(0.3),
    paddingHorizontal: wp(7),
    marginHorizontal: wp(10),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    maxWidth: wp(35),
  },
  text: {
    ...fontConfig.default.semiBold,
    fontSize: 10,
    letterSpacing: 1,
    textTransform: 'uppercase',
    flexShrink: 1,
    textAlign: 'center',
  },
});

export default Tag;
