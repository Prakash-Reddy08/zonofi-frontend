import { CustomSvg, HoverablePopUp, SVGComponent, ThemeContext } from '@zonofi/shared';
import React, { useContext, useMemo, useState } from 'react';
import { View, StyleSheet, Text, Image } from 'react-native';
import { SVGS } from '../Assets';
import {
  dispatch,
  getEvents,
  updateHomePageLastRefreshedDateTime,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { FeedDrawer } from './FeedDrawer';

interface Props {
  showBorder?: boolean;
  nativeId?: string;
}

export const FeedsButton: React.FC<Props> = ({ showBorder, nativeId }) => {
  const { theme } = useContext(ThemeContext);
  const [isOpen, setIsOpen] = useState(false);
  const onOpenFeed = () => {
    dispatch(updateHomePageLastRefreshedDateTime(moment().valueOf()));
    setIsOpen(true);
  };

  const events = useAppSelector(getEvents);

  const unreadNotifications = useMemo(
    () => events.some(({ isRead }) => isRead),
    [events]
  );

  return (
    <>
      <HoverablePopUp
        icon={(highlight) => (
          <View
            style={[
              showBorder && styles.icon,
              {
                backgroundColor: highlight
                  ? theme.filterButton.selected.backgroundColor
                  : theme.primary,
                borderColor: highlight
                  ? theme.filterButton.selected.borderColor
                  : theme.horizontalLine.primary,
                borderRadius: 8,
                padding: 4,
              },
            ]}
            nativeID={nativeId}
          >
            <SVGComponent
              svg={
                unreadNotifications
                  ? SVGS.NotificationUnread
                  : SVGS.Notification
              }
              height={32}
              width={32}
              colors={{ fill: highlight ? theme.secondary : '#808285' }}
            />
          </View>
        )}
        maxWidth={100}
        onClickEvent={onOpenFeed}
        onHoverContent={
          <View
            style={{
              paddingHorizontal: 8,
              paddingVertical: 2,
            }}
          >
            <Text
              style={[
                theme.fontConfig.regular,
                { color: theme.text.primary, fontSize: 14 },
              ]}
            >
              Feeds
            </Text>
          </View>
        }
      />
      <FeedDrawer open={isOpen} onCloseDrawer={() => setIsOpen(false)} />
    </>
  );
};

const styles = StyleSheet.create({
  icon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    cursor: 'pointer',
  },
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
});
