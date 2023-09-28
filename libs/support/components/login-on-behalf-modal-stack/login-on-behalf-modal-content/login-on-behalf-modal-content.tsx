import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  AvatarName,
  Button,
  colors,
  fontConfig,
  Strings,
} from '@zonofi/shared';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { dummyData } from './../../support-customers-stack/support-customers-list/dummyData';
import { default as profilePic } from './../../support-customers-stack/support-customers-list/company-images/1.png';

type Props = {};

export const LoginOnBehalfContent: React.FC<Props> = () => {
  return (
    <View style={styles.outerContainer}>
      <View style={styles.container}>
        <View style={styles.center}>
          <img src={Z_SVGS.PharmarackVertical} />
          <Text style={styles.regular16}>
            Cofirm before you are logging on behalf of different user
          </Text>
        </View>
        <View style={styles.center}>
          <AvatarName
            companyName={dummyData[0].companyName}
            onClick={() => {}}
            profilePic={profilePic}
          />
        </View>
      </View>
      <Button
        variant={'gradient'}
        gradientColors={Object.values(colors.darkBlueLinearGradient)}
        plainColor={colors.chineseWhite.primary}
        text={'Switch Account'}
        outerStyle={styles.buttonContainer}
        textStyle={[
          styles.buttonText,
          {
            color: colors.white.color,
          },
        ]}
        onPress={() => {}}
      />
    </View>
  );
};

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
