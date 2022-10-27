import React from 'react';

import { View, Text } from 'react-native';
import { Avatar, Header as HeaderX } from '@zonofi/shared';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getWorkspace } from '@zonofi/seller-rtk-store';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface HeaderProps {}

export const Header: React.FC<HeaderProps> = ({}) => {
  const workspace = useAppSelector(getWorkspace);
  return (
    <HeaderX
      leftContainer={
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Avatar
            title={workspace?.spaceName ? workspace?.spaceName : ''}
            profileUrl={workspace.profilePic}
          />
          <Text
            style={{
              ...fontConfig.default.regular,
              fontSize: 20,
              color: colors.white.color,
              paddingLeft: 10,
            }}
          >
            {_.startCase(_.camelCase(workspace.spaceName))}
          </Text>
        </View>
      }
    />
  );
};
