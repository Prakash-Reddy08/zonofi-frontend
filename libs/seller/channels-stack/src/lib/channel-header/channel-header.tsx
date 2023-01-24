import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { Avatar, fontConfig } from '@zonofi/shared';
import _ from 'lodash';
import { colors } from '@zonofi/shared';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getWorkspace } from '@zonofi/seller-rtk-store';
import { heightPercentageToDPBoundsViewPort as hvp } from '@zonofi/shared';

export const ChannelHeader = (props: any) => {
  const { user } = props;
  const userName = user ?? 'Unknown';
  // const { colors } = theme;
  const workspace = useAppSelector(getWorkspace);

  return (
    <View style={styles.container}>
      <View style={styles.marginLeftStyles}>
        <Avatar
          title={workspace?.spaceName ? workspace?.spaceName : ''}
          profileUrl={workspace.profilePic}
        />
      </View>
      <Text style={styles.text}>{_.startCase(_.camelCase(userName))}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  marginLeftStyles: {
    marginRight: 12,
  },
  container: {
    backgroundColor: '#020203',
    flexDirection: 'row',
    alignItems: 'center',
    height: hvp(80),
    paddingTop: hvp(20),
  },
  text: {
    color: colors.platinum.color,
    fontSize: 24,
    letterSpacing: 1.4,
    ...fontConfig.default.condensedRegular,
  },
});

export default ChannelHeader;
