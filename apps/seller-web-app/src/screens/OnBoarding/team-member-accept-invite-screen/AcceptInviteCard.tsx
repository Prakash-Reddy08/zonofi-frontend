import { LoginForm, OnboardingForm } from '@zonofi/seller-auth-stack';
import { Z_SVGS } from '@zonofi/seller-design-system';

import React from 'react';
import { View, StyleSheet } from 'react-native';

 export const AcceptInviteCard: React.FC = () => {
  return (
    <>
      <Z_SVGS.Delete />
      <View style={styles.outerContainer}>
        <View style={styles.container}>
          <View style={styles.center}>
            <img src={Z_SVGS.PharmarackVertical} />
            <Text style={styles.regular16}>Welcome to Pharmconnect 2.0!</Text>
          </View>
          <View style={styles.center}>
            <Text style={styles.bold20}>{Strings.LETS_GET_STARTED}</Text>
          </View>
          <View style={styles.center}>
            
        </View>
        <B
          disabled={
            !disableBtn && isMobile
              ? !isMobile && value.length === 10
              : !isValid || locked
          }
          variant={
            !disableBtn &&
            ((isValid && !locked) || (isMobile && value.length === 10))
              ? 'gradient'
              : 'plain'
          }
          gradientColors={Object.values(colors.darkBlueLinearGradient)}
          plainColor={colors.chineseWhite.primary}
          text={Strings.GENERATE_OTP}
          outerStyle={styles.buttonContainer}
          textStyle={[
            styles.buttonText,
            {
              color:
                (isValid && !locked) || (isMobile && value.length === 10)
                  ? colors.white.color
                  : colors.gray.primary,
            },
          ]}
          onPress={onSubmit}
        />
      </View>
    </>
      );
    }


const styles = StyleSheet.create({
  outerContainer: {
    paddingVertical: hp(3),
    paddingHorizontal: wp(5),
    backgroundColor: colors.white.color,
    alignSelf: 'center',
    borderRadius: 22,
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


export default AcceptInviteCard;