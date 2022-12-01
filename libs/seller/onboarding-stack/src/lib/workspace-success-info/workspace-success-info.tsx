import { Z_SVGS } from '@zonofi/seller-design-system';
import { colors, fontConfig, Strings } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface WorkspaceSuccessInfoProps {}

export const WorkspaceSuccessInfo: React.FC<WorkspaceSuccessInfoProps> = () => {
  return (
    <View style={styles.container}>
      <Z_SVGS.WorkspaceSuccess />
      <Text style={styles.boldText}>{Strings.FIRM_SUCCESS}</Text>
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
  container: {
    alignItems: 'center',
    justifyContent: 'space-evenly',
    flex: 1,
    paddingTop: hp(10),
  },
  boldText: {
    color: colors.white.color,
    ...fontConfig.default.semiBold,
    fontSize: 30,
    textAlign: 'center',
  },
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
    paddingHorizontal: wp(5),
    alignItems: 'center',
  },
});

export default WorkspaceSuccessInfo;
