import { colors, fontConfig, Strings } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface StartEkycInfoProps {}

export const StartEkycInfo: React.FC<StartEkycInfoProps> = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.boldText}>{Strings.OMNICOLLECT}</Text>
      <Text style={styles.lightText}>{Strings.ONE_STOP_SOLUTION}</Text>
      <Text style={[styles.lightText, { color: colors.manatee.color }]}>
        {Strings.ENABLE_OMNI_COLLECT}
      </Text>
      <View>
        <Text style={styles.boldText18}>{Strings.SIMPLE_PROCESS}</Text>
        <Text style={styles.boldText18}>
          <Icon name="circle" type="material" color={colors.white.color} />
          {`  ${Strings.UPLOAD_PAN_CARD}`}
        </Text>
        <Text style={styles.boldText18}>
          <Icon name="circle" type="material" color={colors.white.color} />
          {`  ${Strings.UPLOAD_AADHAR_CARD}`}
        </Text>
        <Text style={styles.boldText18}>
          <Icon name="circle" type="material" color={colors.white.color} />
          {`  ${Strings.UPLOAD_BANK_DETAILS}`}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: wp(3),
  },
  boldText: {
    ...fontConfig.default.semiBold,
    fontSize: 24,
    color: colors.white.color,
    lineHeight: 34,
    letterSpacing: 0.48,
  },
  lightText: {
    ...fontConfig.default.firaSansBook,
    fontSize: 17,
    color: colors.cultured.color,
    textAlign: 'center',
    letterSpacing: 0.34,
    lineHeight: 23,
  },
  boldText18: {
    ...fontConfig.default.medium,
    fontSize: 18,
    color: colors.white.color,
    lineHeight: 22,
    paddingVertical: hp(1.5),
  },
});

export default StartEkycInfo;
