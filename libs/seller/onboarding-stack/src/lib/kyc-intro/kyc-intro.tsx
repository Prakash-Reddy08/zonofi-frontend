import { colors, fontConfig, Strings } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface KycIntroProps {}

export const KycIntro: React.FC<KycIntroProps> = () => {
  return (
    <View
      style={{
        justifyContent: 'space-evenly',
        height: hp(60),
        alignItems: 'center',
      }}
    >
      <View style={styles.section}>
        <Text style={styles.regularText}>{Strings.OMNICOLLECT}</Text>
        <Text style={styles.lightText}>{Strings.EKYC_INTRO}</Text>
      </View>
      <View>
        <Text style={styles.regularText}>
          <Icon name="circle" type="material" color={colors.white.color} />
          {`  ${Strings.GO_LIVE}`}
        </Text>
        <Text style={styles.regularText}>
          <Icon name="circle" type="material" color={colors.white.color} />
          {`  ${Strings.SAFE_SECURE}`}
        </Text>
        <Text style={styles.regularText}>
          <Icon name="circle" type="material" color={colors.white.color} />
          {`  ${Strings.TRANSCTION_SUPPORT}`}
        </Text>
      </View>
      <Text style={styles.lightText}>{Strings.START_WITH_ZONOMONEY}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  regularText: {
    ...fontConfig.default.medium,
    fontSize: 20,
    color: colors.white.color,
  },
  lightText: {
    ...fontConfig.default.condensedRegular,
    fontSize: 14,
    color: colors.manatee.color,
    textAlign: 'center',
  },
  section: {
    paddingVertical: hp(3),
    paddingHorizontal: wp(10),
    alignItems: 'center',
  },
});

export default KycIntro;
