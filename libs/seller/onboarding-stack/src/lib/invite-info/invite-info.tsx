import { Z_SVGS } from '@zonofi/seller-design-system';
import { colors, fontConfig, Strings } from '@zonofi/shared';
import { View, StyleSheet, Text } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
/* eslint-disable-next-line */
export interface InviteInfoProps {
  companyName: string;
  userName: string;
}

export const InviteInfo: React.FC<InviteInfoProps> = ({
  companyName,
  userName,
}) => {
  return (
    <View style={styles.container}>
      <Z_SVGS.TeamCycling
        //@ts-ignore
        height={220}
        width={350}
      />
      <View style={styles.textContainer}>
        <Text style={styles.regular14}>{Strings.FIRM_INVITE}</Text>
        <Text style={styles.semiBold18}>{companyName}</Text>
        <Text style={styles.regular14}>
          {Strings.TEAM_USER_NAME.replace('X', userName)}
        </Text>
        <View style={styles.inviteTextContainer}>
          <Text style={[styles.teamText, styles.padding]}>
            {Strings.PART_OF_TEAM}
          </Text>
          <Text style={styles.teamText}>
            {Strings.ACCEPT_INVITE.replace('X', userName)}
          </Text>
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
