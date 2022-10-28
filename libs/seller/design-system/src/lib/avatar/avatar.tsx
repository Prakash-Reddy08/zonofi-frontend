import { AvatarSizeVariants, hash } from '@zonofi/seller-utilities';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import { Avatar } from 'react-native-paper';

import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import _ from 'lodash';
/* eslint-disable-next-line */
export interface AvatarIconProps {
  title: string;
  variant?: AvatarSizeVariants;
  source?: string;
}

export const AvatarIcon: React.FC<AvatarIconProps> = ({
  title,
  variant = AvatarSizeVariants.LARGE,
  source,
}) => {
  const backGrounds = [
    colors.pastelRed.color,
    colors.chineseGold.color,
    colors.middleBlue.color,
    colors.acidGreen.color,
    colors.titaniumYellow.color,
    colors.seaGreenCrayola.color,
    colors.vividOrchid.color,
    colors.blue.color,
    colors.byzontine.color,
    colors.uclaBlue.color,
  ];
  const bgColor = backGrounds[hash(title, backGrounds.length)];

  const renderAvatarText = () => {
    return (
      <Avatar.Text
        size={variant === AvatarSizeVariants.SMALL ? 16 : 40}
        label={title.charAt(0)}
        style={{
          backgroundColor: bgColor,
          marginHorizontal:
            variant === AvatarSizeVariants.SMALL ? wp(1) : wp(2),
        }}
        labelStyle={[
          styles.avatarText,
          { fontSize: variant === AvatarSizeVariants.SMALL ? 10 : 28 },
        ]}
      />
    );
  };

  return (
    <>
      {!_.isUndefined(source) ? (
        <Avatar.Image
          source={{ uri: source }}
          size={variant === AvatarSizeVariants.SMALL ? 15 : 40}
        />
      ) : (
        renderAvatarText()
      )}
    </>
  );
};

const styles = StyleSheet.create({
  avatarText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
  },
});

export default Avatar;
