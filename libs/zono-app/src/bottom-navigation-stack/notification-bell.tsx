import {
  EntityType,
  getHomePageLastRefreshedDateTime,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import UltimateConfig from 'react-native-ultimate-config';
import { SVGS } from '../assets';
import { useEventsPagination } from '../helpers';
import { colors, globalStyles } from '../styles';
import { AppName, Copilot } from '../types';

interface NofiticationBell {
  onPress: () => void;
  copilot?: Copilot;
}

export const NofiticationBell: React.FC<NofiticationBell> = ({
  onPress,
  copilot,
}) => {
  return (
    <TouchableOpacity
      {...copilot}
      onPress={onPress}
      style={[
        globalStyles.p8,
        globalStyles.borderRd20,
        {
          backgroundColor: colors['lightTheme'].secondary,
          borderWidth: 0.5,
          borderColor: colors['lightTheme'].davysGrey50Opacity,
        },
      ]}
    >
      <SVGS.Bell
        fill={colors['lightTheme'].primary}
        stroke={
          UltimateConfig.APP === AppName.PHARMCONNECT
            ? colors['lightTheme'].primary
            : colors['lightTheme'].black
        }
      />
      <NotificationIcon />
    </TouchableOpacity>
  );
};

interface NotificationIconProps {}

const NotificationIcon: React.FC<NotificationIconProps> = () => {
  const lastRefreshedDateTime = useAppSelector(
    getHomePageLastRefreshedDateTime
  );
  const { notifications } = useEventsPagination([
    EntityType.Order,
    EntityType.Claim,
  ]);

  const isRead = notifications?.some((i) => i?.isRead?.toString() === 'false');
  return (
    isRead && (
      <Icon
        name="dot-single"
        type="entypo"
        color="red"
        size={40}
        style={[globalStyles.posAbsolute, styles.absolute]}
      />
    )
  );
};

const styles = StyleSheet.create({
  absolute: {
    top: -14,
    right: 2,
  },
});
