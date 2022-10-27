import React from 'react';

import { View, Text, StyleSheet } from 'react-native';
import { Avatar, Header } from '@zonofi/shared';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getWorkspace } from '@zonofi/seller-rtk-store';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface CustomerSideStackHeaderProps {}

export const CustomerSideStackHeader: React.FC<
  CustomerSideStackHeaderProps
> = ({}) => {
  const workspace = useAppSelector(getWorkspace);
  return (
    <Header
      leftContainer={
        <View style={styles.rowContainer}>
          <Avatar
            title={workspace?.spaceName ? workspace?.spaceName : ''}
            profileUrl={workspace.profilePic}
          />
          <Text style={styles.spaceName}>
            {_.startCase(_.camelCase(workspace.spaceName))}
          </Text>
        </View>
      }
      rightContainer={
        <View style={styles.rowContainer}>
          <Icon
            name="search"
            type="fontisto"
            color={colors.white.color}
            size={20}
          />
          <Icon
            name="sliders-h"
            type="font-awesome5"
            color={colors.white.color}
            size={20}
            style={styles.icon}
          />
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
  rowContainer: { flexDirection: 'row', alignItems: 'center' },
  spaceName: {
    ...fontConfig.default.light,
    fontSize: 24,
    color: colors.white.color,
    paddingLeft: wvp(10),
  },
  icon: { paddingLeft: wvp(18) },
});
