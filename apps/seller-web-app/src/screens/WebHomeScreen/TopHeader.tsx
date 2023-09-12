import React, { useContext, useState } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SVGS } from '@zonofi/seller-components';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import { ThemeContext, colors } from '@zonofi/shared';
import { Text } from 'react-native';
import { getWorkspace, useAppSelector } from '@zonofi/seller-rtk-store';
import { FeedDrawer } from './FeedDrawer';

export const TopHeader = () => {
  const { theme } = useContext(ThemeContext);
  const workspaceData = useAppSelector(getWorkspace);
  const connectedPOD = useGetConnectedPOD();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View
      style={[
        styles.flexRow,
        styles.justifyBetween,
        styles.height75,
        styles.width100Percent,
      ]}
    >
      <View style={[{ height: 40 }]}>
        <Text style={{ ...theme.fontConfig.semiBold, fontSize: 24 }}>
          {`Hello ${workspaceData.spaceName}`}
        </Text>
        <Text
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 16,
            color: '#808285',
          }}
        >
          Welcome to PharmaConnect 2.0
        </Text>
      </View>
      <View style={[styles.flexRow, styles.gap10]}>
        <TouchableOpacity
          style={styles.bellIcon}
          onPress={() => setIsOpen(true)}
        >
          <Icon
            type={'material-community'}
            name={'bell-outline'}
            size={32}
            color={colors.gray.primary}
          />
        </TouchableOpacity>
        <Image
          source={{
            uri:
              connectedPOD.pod === 'pharmConnect' ? SVGS.PharmConnectIcon : '',
          }}
          style={{
            height: 40,
            width: 80,
          }}
        />
      </View>
      <FeedDrawer open={isOpen} onCloseDrawer={() => setIsOpen(false)} />
    </View>
  );
};

const styles = StyleSheet.create({
  flexRow: {
    flexDirection: 'row',
  },
  marginTop30: {
    marginTop: 30,
  },
  justifyBetween: {
    justifyContent: 'space-between',
  },
  gap10: {
    // @ts-ignore
    gap: 10,
  },
  height75: {
    height: 75,
  },
  width100Percent: {
    width: '100%',
  },
  bellIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.zonoWhite.color,
    borderColor: colors.lightGrey.secondColor,
    borderWidth: 1,
    borderRadius: 8,
  },
});
