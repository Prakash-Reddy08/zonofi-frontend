import React, { useState } from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Avatar, Header as HeaderX } from '@zonofi/shared';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  getEvents,
  updateFeedsScreenLastVisitedTime,
  getWorkspace,
} from '@zonofi/seller-rtk-store';
import { colors, fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import _ from 'lodash';
import moment from 'moment';
import { useFocusEffect } from '@react-navigation/native';

/* eslint-disable-next-line */
export interface HeaderProps {
  navigate: () => void;
  openDrawer: () => void;
  badgeCounter?: number;
}

export const Header: React.FC<HeaderProps> = ({
  navigate,
  badgeCounter = 2,
  openDrawer,
}) => {
  const workspace = useAppSelector(getWorkspace);
  const events = useAppSelector(getEvents);
  // const lastRefreshedDateTime = useAppSelector(updateFeedsScreenLastVisitedTime);

  const [badgeCount, setBadgeCount] = useState(0);

  // useFocusEffect(
  //   React.useCallback(() => {
  //     if (events) {
  //       const count = events?.filter(
  //         (x) => moment(lastRefreshedDateTime).diff(x?.date) < 0
  //       )?.length;
  //       setBadgeCount(count ?? 0);
  //     }
  //   }, [events, lastRefreshedDateTime])
  // );

  return (
    <HeaderX
      leftContainer={
        <TouchableOpacity style={styles.container} onPress={openDrawer}>
          <Avatar
            title={workspace?.spaceName ? workspace?.spaceName : ''}
            profileUrl={workspace.profilePic}
          />
          <Text style={styles.text}>
            {_.startCase(_.camelCase(workspace.spaceName))}
          </Text>
        </TouchableOpacity>
      }
      rightContainer={
        <TouchableOpacity
          style={styles.feedsButton}
          onPress={() => {
            setBadgeCount(0);
            navigate();
          }}
        >
          <Z_SVGS.Bell />
          <View style={[styles.badge, { opacity: badgeCount ? 1 : 0 }]}>
            <Text style={styles.badgeCounter}>{badgeCount}</Text>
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
    top: 25,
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
