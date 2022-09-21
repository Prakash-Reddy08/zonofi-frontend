/* eslint-disable-next-line */
import { Strings } from '@zonofi/helpers';
import {
  AvatarIcon,
  colors,
  fontConfig,
} from '@zonofi/seller-app-design-system';
import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
export interface WorkspaceHeaderProps {}

export const WorkspaceHeader: React.FC<WorkspaceHeaderProps> = ({}) => {
  return (
    <View style={styles.container}>
      <AvatarIcon title={'Wipro'} />
      <Text style={styles.company}>{Strings.WIPRO}</Text>
      <View style={styles.right}>
        <Text style={styles.change} onPress={() => {}}>
          {Strings.CHANGE.toUpperCase()}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center' },
  company: {
    color: colors.white.color,
    fontSize: 18,
    ...fontConfig.default.semiBold,
  },
  change: {
    lineHeight: 28,
    color: colors.PearlAqua.color,
    fontSize: 14,
    letterSpacing: 1.4,
    ...fontConfig.default.semiBold,
  },
  right: {
    width: wp(43),
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
});
