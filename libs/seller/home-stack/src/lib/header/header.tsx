import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Avatar, Header as HeaderX } from '@zonofi/shared';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getWorkspace } from '@zonofi/seller-rtk-store';
import { colors, fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface HeaderProps {
  navigate: () => void;
  badgeCounter?: number;
}

export const Header: React.FC<HeaderProps> = ({
  navigate,
  badgeCounter = 2,
}) => {
  const workspace = useAppSelector(getWorkspace);
  return (
    <HeaderX
      leftContainer={
        <View style={styles.container}>
          <Avatar
            title={workspace?.spaceName ? workspace?.spaceName : ''}
            profileUrl={workspace.profilePic}
          />
          <Text style={styles.text}>
            {_.startCase(_.camelCase(workspace.spaceName))}
          </Text>
        </View>
      }
      rightContainer={
        <TouchableOpacity style={styles.feedsButton} onPress={navigate}>
          <Z_SVGS.Bell />
          <View style={[styles.badge, { opacity: badgeCounter ? 1 : 0 }]}>
            <Text style={styles.badgeCounter}>{badgeCounter}</Text>
          </View>
        </TouchableOpacity>
      }
    />
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center' },
  text: {
    ...fontConfig.default.regular,
    fontSize: 20,
    color: colors.white.color,
    paddingLeft: 10,
  },
  feedsButton: { justifyContent: 'center', marginRight: 10 },
  badge: {
    backgroundColor: colors.venetianRed.color,
    height: 18,
    width: 18,
    borderRadius: 9,
    position: 'absolute',
    left: 8,
    top: 14,
    justifyContent: 'center',
    alignContent: 'center',
  },
  badgeCounter: {
    ...fontConfig.default.bold,
    color: colors.white.color,
    fontSize: 10,
    textAlign: 'center',
  },
});
