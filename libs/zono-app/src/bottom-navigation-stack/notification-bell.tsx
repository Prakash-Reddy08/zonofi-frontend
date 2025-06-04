import {
  EntityType,
  getHomePageLastRefreshedDateTime,
  TrackEventType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../assets';
import { useEventsPagination } from '../helpers';
import { colors, globalStyles } from '../styles';
import { TouchableEvent } from '../common';

interface NofiticationBell {
  onPress: () => void;
}

export const NofiticationBell: React.FC<NofiticationBell> = ({ onPress }) => {
  return (
    <TouchableEvent
      onPress={onPress}
      eventType={TrackEventType.VIEW_NOTIFICATIONS}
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
        stroke={colors['lightTheme'].black}
      />
      <NotificationIcon />
    </TouchableEvent>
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
        color={colors['lightTheme'].red}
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
