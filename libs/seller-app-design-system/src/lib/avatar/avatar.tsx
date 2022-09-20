import { AvatarSizeVariants, hash } from '@zonofi/helpers';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import { Avatar } from 'react-native-paper';

/* eslint-disable-next-line */
export interface AvatarIconProps {
  title: string;
  variant?: AvatarSizeVariants;
}

export const AvatarIcon: React.FC<AvatarIconProps> = ({
  title,
  variant = AvatarSizeVariants.LARGE,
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
  return (
    <Avatar.Text
      size={AvatarSizeVariants.SMALL ? 12 : 45}
      label={title.charAt(0)}
    ></Avatar.Text>
    // <View
    //   style={[
    //     variant === AvatarSizeVariants.SMALL
    //       ? styles.avatarContainerSmall
    //       : styles.avatarContainer,
    //     { backgroundColor: bgColor },
    //   ]}
    // >
    //   <Text
    //     style={[
    //       styles.avatarText,
    //       { fontSize: variant === AvatarSizeVariants.SMALL ? 12 : 45 },
    //     ]}
    //   >
    //     {title.charAt(0)}
    //   </Text>
    // </View>
  );
};

const styles = StyleSheet.create({
  avatarContainer: {
    height: hp(7),
    width: hp(7),
    borderRadius: hp(7) / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarContainerSmall: {
    height: hp(2),
    width: hp(2),
    borderRadius: hp(2) / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    ...fontConfig.default.bold,
    color: colors.white.color,
  },
});

export default Avatar;
