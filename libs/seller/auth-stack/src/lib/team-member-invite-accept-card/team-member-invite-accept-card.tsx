import { LoginForm, OnboardingForm } from '@zonofi/seller-auth-stack';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { Button, colors, fontConfig, Strings } from '@zonofi/shared';

import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

export const TeamMemberInviteAcceptCard: React.FC = () => {
  return (
    <>
      <View style={styles.outerContainer}>
        <img
          width="33vw"
          style={{ width: '33vw', alignSelf: 'center' }}
          src={Z_SVGS.TeamMemberInviteCardBg}
        />

        <View style={styles.container}>
          <View style={styles.center}>
            <Text style={styles.regular16}>
              You have been invited to the firm
            </Text>
            <Text style={styles.bold20}>SUN PHARMA</Text>
            <Text style={styles.regular16}>by Venkateshwara Rao</Text>
          </View>
          <View style={styles.center}>
            <Text style={styles.regular16}>
              PharmConnect 2.0 work best when you are a part of a team. Accept
              the invite and start collaborating with your team members from Sun
              Pharma.
            </Text>
          </View>
        </View>
        <Button
          variant={'gradient'}
          gradientColors={Object.values(colors.darkBlueLinearGradient)}
          plainColor={colors.chineseWhite.primary}
          outerStyle={styles.buttonContainer}
          text={'Accept the Invite'}

          // textStyle={[
          //   styles.buttonText,
          //   {
          //     color:
          //       (isValid && !locked) || (isMobile && value.length === 10)
          //         ? colors.white.color
          //         : colors.gray.primary,
          //   },
          // ]}
          // onPress={onSubmit}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    paddingBottom: hp(3),
    paddingHorizontal: wp(5),
    backgroundColor: colors.white.color,
    alignSelf: 'center',
    borderRadius: 22,
    width: '33vw',
    height: '65vh',
  },
  container: { flex: 1, justifyContent: 'space-between', alignItems: 'center' },
  center: { alignItems: 'center', paddingVertical: hp(1.5) },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 16,
  },
  regular16: {
    fontSize: 16,
    lineHeight: 21,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
    paddingVertical: hp(1),
    textAlign: 'center',
  },
  bold20: {
    fontSize: 20,
    lineHeight: 26,
    ...fontConfig.default.segoeBold,
    color: colors.eerieBlack.teritiary,
  },
  regular12: {
    fontSize: 12,
    lineHeight: 16,
    ...fontConfig.default.segoeRegular,
    color: colors.manatee.color,
  },
  error: {
    fontSize: 14,
    color: colors.venetianRed.color,
    ...fontConfig.default.segoeBold,
    textAlign: 'center',
    lineHeight: 16,
    paddingVertical: hp(1),
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
  },
  buttonContainer: { paddingTop: hp(2) },
});

export default TeamMemberInviteAcceptCard;
