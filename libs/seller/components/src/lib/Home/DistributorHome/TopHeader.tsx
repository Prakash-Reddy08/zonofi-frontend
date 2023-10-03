import React, { useContext, useMemo, useState } from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useGetConnectedPOD } from '@zonofi/seller-utilities';
import { ThemeContext, colors } from '@zonofi/shared';
import { Text } from 'react-native';
import {
  dispatch,
  getWorkspace,
  updateHomePageLastRefreshedDateTime,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { FeedDrawer } from './FeedDrawer';
import moment from 'moment';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { SVGS } from '../../Assets';
import { LogoutMenu } from './LogoutMenu';
import { handleResize } from '../helpers';
import _ from 'lodash';

export const TopHeader = () => {
  const { theme } = useContext(ThemeContext);
  const workspaceData = useAppSelector(getWorkspace);
  const connectedPOD = useGetConnectedPOD();
  const [isOpen, setIsOpen] = useState(false);
  const onOpenFeed = () => {
    dispatch(updateHomePageLastRefreshedDateTime(moment().valueOf()));
    setIsOpen(true);
  };

  const fontSize = useMemo(() => handleResize(), [window.innerWidth]);

  return (
    <View
      style={[
        styles.flexRow,
        styles.justifyBetween,
        styles.width100Percent,
        { alignItems: 'center' },
      ]}
    >
      <View>
        <Text style={{ ...theme.fontConfig.semiBold, fontSize: fontSize?.xl }}>
          {`Hello, ${_.startCase(_.camelCase(workspaceData.spaceName))}`}
        </Text>
        <Text
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: fontSize?.md,
            color: '#808285',
          }}
        >
          Welcome to PharmConnect 2.0
        </Text>
      </View>
      <View style={[styles.flexRow, styles.gap10]}>
        <TouchableOpacity style={[styles.bellIcon]} disabled={true}>
          <Image
            source={{ uri: Z_SVGS.Help }}
            style={{
              height: 24,
              width: 24,
            }}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.bellIcon} onPress={onOpenFeed}>
          <Image
            source={{ uri: SVGS.Notification }}
            style={{
              height: 24,
              width: 24,
            }}
          />
        </TouchableOpacity>
        <LogoutMenu />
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
