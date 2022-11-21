import { Z_SVGS } from '@zonofi/seller-design-system';
import { useGetTeamInviteQuery } from '@zonofi/seller-rtk-store';
import { colors, fontConfig, Strings } from '@zonofi/shared';
import { useEffect } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
/* eslint-disable-next-line */
export interface InviteInfoProps {}

export const InviteInfo: React.FC<InviteInfoProps> = () => {
  const { data, isLoading } = useGetTeamInviteQuery();

  return (
    <View style={styles.container}>
      <Z_SVGS.TeamCycling height={220} width={350} />
      <View style={styles.textContainer}>
        <Text style={styles.regular14}>{Strings.FIRM_INVITE}</Text>
        <Text style={styles.semiBold18}>
          {data?.teamInvites[0]?.senderWorkspace?.companyName}
        </Text>
        <Text style={styles.regular14}>
          {Strings.TEAM_USER_NAME.replace(
            'X',
            data?.teamInvites[0]?.senderWorkspace?.userName
          )}
        </Text>
        <View style={styles.inviteTextContainer}>
          <Text style={[styles.teamText, styles.padding]}>
            {Strings.PART_OF_TEAM}
          </Text>
          <Text style={styles.teamText}>{Strings.ACCEPT_INVITE}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { width: wp(85) },
  regular14: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
  },
  semiBold18: {
    ...fontConfig.default.semiBold,
    fontSize: 18,
    color: colors.white.color,
  },
  textContainer: { alignItems: 'center', marginVertical: hp(3) },
  teamText: {
    color: colors.manatee.color,
    ...fontConfig.default.regular,
    fontSize: 14,
    textAlign: 'center',
  },
  inviteTextContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: hp(2),
  },
  padding: { paddingVertical: hp(2) },
});
export default InviteInfo;
