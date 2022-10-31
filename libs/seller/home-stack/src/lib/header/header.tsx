import React from 'react';

import { View, Text, TouchableOpacity } from 'react-native';
import { Avatar, Header as HeaderX } from '@zonofi/shared';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getWorkspace } from '@zonofi/seller-rtk-store';
import { colors, fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface HeaderProps {
  navigate: () => void;
}

export const Header: React.FC<HeaderProps> = ({ navigate }) => {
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
      rightContainer={
        <TouchableOpacity
          style={{ justifyContent: 'center', marginRight: 10 }}
          onPress={navigate}
        >
          <Z_SVGS.Bell />
        </TouchableOpacity>
      }
    />
  );
};
