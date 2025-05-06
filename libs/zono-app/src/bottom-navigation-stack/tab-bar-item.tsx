import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { Platform, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { ZONOAPPROUTES } from '../constants';
import { SVGS } from '../assets';
import { Text, TouchableEvent } from '../common';
import {
  TrackEventType,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { isAndroid, isIos } from '@zonofi/common';

interface TabBarItemProps {
  isFocused: boolean;
  options: BottomTabNavigationOptions;
  onPress?: () => void;
  onLongPress?: () => void;
  label: string;
  routeName: string;
}

const RouteIcons: Record<string, string> = {
  [ZONOAPPROUTES.HOME_SCREEN]: SVGS.ZotokCircleDarkGrey,
  [ZONOAPPROUTES.THREAD_SCREEN]: SVGS.Threads,
  [ZONOAPPROUTES.PRINCIPAL_SELECTION_SCREEN]: SVGS.Buy,
  [ZONOAPPROUTES.DAYBOOK_SCREEN]: SVGS.Daybook,
  [ZONOAPPROUTES.OFFERS_SCREEN]: SVGS.OfferIcon,
  [ZONOAPPROUTES.PROMOTION_LIST_SCREEN]: SVGS.Promotion,
};

const tabItemEventType: Record<string, TrackEventType | undefined> = {
  [ZONOAPPROUTES.HOME_SCREEN]: TrackEventType.CLICK_HOME,
  [ZONOAPPROUTES.THREAD_SCREEN]: TrackEventType.CLICK_THREADS,
  [ZONOAPPROUTES.PRINCIPAL_SELECTION_SCREEN]: undefined,
  [ZONOAPPROUTES.DAYBOOK_SCREEN]: TrackEventType.CLICK_ON_DAYBOOK,
  [ZONOAPPROUTES.OFFERS_SCREEN]: undefined,
  [ZONOAPPROUTES.PROMOTION_LIST_SCREEN]: TrackEventType.CLICK_PROMOTIONS,
};

export const TabBarItem: React.FC<TabBarItemProps> = ({
  routeName,
  label,
  isFocused,
  options,
  onLongPress,
  onPress,
}) => {
  const loggedInUserType = useGetLoggedInUserType();

  const RoutesToRender: Record<string, boolean> = {
    [ZONOAPPROUTES.HOME_SCREEN]: true,
    [ZONOAPPROUTES.THREAD_SCREEN]: true,
    [ZONOAPPROUTES.PRINCIPAL_SELECTION_SCREEN]:
      loggedInUserType === 'distributor',
    [ZONOAPPROUTES.DAYBOOK_SCREEN]: loggedInUserType !== 'distributor',
    [ZONOAPPROUTES.OFFERS_SCREEN]: loggedInUserType === 'distributor',
    [ZONOAPPROUTES.PROMOTION_LIST_SCREEN]: loggedInUserType !== 'distributor',
  };

  if (!RoutesToRender[routeName]) return null;
  const SVG = RouteIcons[routeName] as any;
  const eventType = tabItemEventType[routeName];

  return (
    <TouchableEvent
      activeOpacity={0.8}
      accessibilityRole="button"
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={options.tabBarAccessibilityLabel}
      testID={options.tabBarTestID}
      eventType={eventType}
      onPress={onPress}
      onLongPress={onLongPress}
      style={[globalStyles.flex1]}
    >
      <View
        style={[
          isAndroid() && globalStyles.pV10,
          isIos() && globalStyles.pT10,
          isIos() && globalStyles.pB20,
          globalStyles.flexColumnAlCenter,
        ]}
      >
        <SVG
          fill={
            !isFocused
              ? colors['lightTheme'].tabBar.inActive
              : colors['lightTheme'].tabBar.active
          }
        />
        <Text
          style={[
            globalStyles.ttHovesDemiBold12,
            globalStyles.mT2,
            {
              color: !isFocused
                ? colors['lightTheme'].tabBar.inActive
                : colors['lightTheme'].tabBar.active,
            },
          ]}
        >
          {label}
        </Text>
      </View>
    </TouchableEvent>
  );
};
