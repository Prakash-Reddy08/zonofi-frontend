import { Z_SVGS } from '@zonofi/seller-design-system';
import { Button, colors, fontConfig, Strings } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface WorkspaceSuccessInfoProps {}

export const WorkspaceSuccessInfo: React.FC<WorkspaceSuccessInfoProps> = () => {
  return (
    <View style={styles.container}>
      <View style={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <img
          src={Z_SVGS.SuccessTick}
          style={{ height: 120, width: 120, paddingBottom: hp(3) }}
        />
        <Text
          style={{
            ...fontConfig.default.segoeBold,
            fontSize: 22,
            lineHeight: 25,
            color: colors.eerieBlack.teritiary,
            textAlign: 'center',
          }}
        >
          Congratulations!
        </Text>
        <View style={{ paddingVertical: hp(1) }}>
          <Text
            style={{
              ...fontConfig.default.segoeRegular,
              fontSize: 16,
              lineHeight: 19,
              color: colors.eerieBlack.teritiary,
              textAlign: 'center',
            }}
          >
            You are successfully connected with
          </Text>
          <Text
            style={{
              ...fontConfig.default.segoeBold,
              fontSize: 16,
              lineHeight: 19,
              color: colors.eerieBlack.teritiary,
              textAlign: 'center',
            }}
          >
            AstraZeneca
          </Text>
        </View>
        <Text
          style={{
            ...fontConfig.default.segoeRegular,
            fontSize: 14,
            lineHeight: 17,
            color: colors.eerieBlack.teritiary,
            textAlign: 'center',
          }}
        >
          Seamless commerce journey is now at your fingertips. Enjoy the
          convenience of hassle-free transactions
        </Text>
      </View>
      <Button
        variant="gradient"
        gradientColors={Object.values(colors.darkBlueLinearGradient)}
        text="Go to Home"
        // outerStyle={{ paddingVertical: hp(2) }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: hp(3),
    backgroundColor: colors.white.color,
    height: hp(50),
    width: wp(35),
    alignSelf: 'center',
    borderRadius: 22,
    justifyContent: 'space-evenly',
    paddingHorizontal: wp(10),
  },
  boldText: {
    color: colors.white.color,
    ...fontConfig.default.semiBold,
    fontSize: 30,
    textAlign: 'center',
  },
});

export default WorkspaceSuccessInfo;
