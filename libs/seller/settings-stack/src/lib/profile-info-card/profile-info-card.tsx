import { colors, fontConfig } from '@zonofi/seller-design-system';
import { getWorkspace } from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { Avatar } from '@zonofi/shared';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ProfileInfoCardProps {}

export const ProfileInfoCard: React.FC<ProfileInfoCardProps> = () => {
  const workspace = useAppSelector(getWorkspace);
  return (
    <View style={styles.container}>
      <Avatar
        title={workspace?.spaceName ?? ''}
        profileUrl={workspace?.profilePic}
        size={75}
      />
      <View style={styles.textContainer}>
        <Text style={styles.regularText18}>{workspace?.spaceName ?? ''}</Text>
        <Text style={styles.regularText14}>
          {workspace?.businessDetails?.mobile &&
            `+91 ${workspace?.businessDetails?.mobile.slice(3)}`}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: hp(3) },
  textContainer: { paddingTop: hp(2), alignItems: 'center' },
  regularText18: {
    ...fontConfig.default.medium,
    fontSize: 18,
    color: colors.white.color,
    lineHeight: 24,
  },
  regularText14: {
    ...fontConfig.default.medium,
    fontSize: 14,
    color: colors.white.color,
    lineHeight: 19,
  },
});

export default ProfileInfoCard;
