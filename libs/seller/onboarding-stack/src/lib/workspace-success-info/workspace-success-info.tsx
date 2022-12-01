import { Z_SVGS } from '@zonofi/seller-design-system';
import { colors, fontConfig, Strings } from '@zonofi/shared';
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
      <Z_SVGS.WorkspaceSuccess />
      <Text style={styles.boldText}>{Strings.FIRM_SUCCESS}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingTop: hp(10),
  },
  boldText: {
    color: colors.white.color,
    ...fontConfig.default.semiBold,
    fontSize: 30,
    textAlign: 'center',
  },
});

export default WorkspaceSuccessInfo;
