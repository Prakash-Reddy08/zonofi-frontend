import { SvgAsset, SVGS, fontConfig } from '@zonofi/zono-money-design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { getTeamMember, store } from '@zonofi/zono-money-store';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ProfileInfoCardProps {}

export const ProfileInfoCard: React.FC<ProfileInfoCardProps> = () => {
  const teamMember = getTeamMember(store.getState());
  return (
    <View style={styles.container}>
      <SvgAsset SVGComponent={SVGS.UserIcon} height={98} width={98} />
      <View style={styles.textContainer}>
        <Text style={styles.regularText18}>{teamMember?.name}</Text>
        <Text style={styles.regularText14}>
          {`+91 ${teamMember?.mobile.slice(3)}`}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: hp(3) },
  textContainer: { paddingTop: hp(2), alignItems: 'center' },
  regularText18: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 18,
    color: colors.white.color,
    lineHeight: 24,
  },
  regularText14: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 14,
    color: colors.white.color,
    lineHeight: 19,
  },
});

export default ProfileInfoCard;
