import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { getCartSummary, useAppSelector } from '@zonofi/seller-rtk-store';
import React from 'react';
import { Pressable, View, StyleSheet } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { AppName, Copilot } from '../types';
import UltimateConfig from 'react-native-ultimate-config';
import { Text } from '../common';

interface CartTabBarItemProps {
  onPress?: () => void;
  label: string;
  isFocused: boolean;
  options: BottomTabNavigationOptions;
  onLongPress: () => void;
  copilot?: Copilot;
}

export const CartTabBarItem: React.FC<CartTabBarItemProps> = ({
  onPress,
  isFocused,
  label,
  options,
  onLongPress,
  copilot,
}) => {
  const cartCount = useAppSelector(getCartSummary)?.totalSKUCount;
  return (
    <Pressable
      {...copilot}
      accessibilityRole="button"
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={options.tabBarAccessibilityLabel}
      testID={options.tabBarTestID}
      onPress={onPress}
      onLongPress={onLongPress}
      style={[
        globalStyles.flex1,
        {
          borderTopColor: isFocused
            ? colors['lightTheme'].primary
            : colors['lightTheme'].secondary,
          borderTopWidth: 4,
          borderStyle: 'solid',
        },
      ]}
    >
      <View style={[globalStyles.pV10, globalStyles.flexColumnAlCenter]}>
        <SVGS.CartInActive
          fill={
            !isFocused
              ? UltimateConfig.APP_NAME === AppName.PHARMCONNECT
                ? colors['lightTheme'].davysGrey
                : colors['lightTheme'].grey50Opacity
              : colors['lightTheme'].primary
          }
        />
        <Text
          style={[
            globalStyles.poppinMedium10,
            globalStyles.mT2,
            {
              color: !isFocused
                ? UltimateConfig.APP_NAME === AppName.PHARMCONNECT
                  ? colors['lightTheme'].davysGrey
                  : colors['lightTheme'].grey50Opacity
                : colors['lightTheme'].primary,
            },
          ]}
        >
          {label}
        </Text>
        {cartCount > 0 && (
          <View
            style={[
              styles.badge,
              { backgroundColor: colors['lightTheme'].darkRed },
            ]}
          >
            <Text
              style={[
                globalStyles.textAlignCenter,
                globalStyles.poppinSemiBold10,
                {
                  color: colors['lightTheme'].white,
                },
              ]}
            >
              {cartCount}
            </Text>
          </View>
        )}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  badge: {
    minWidth: 20,
    paddingHorizontal: 1,
    borderRadius: 10,
    position: 'absolute',
    top: 10,
    right: 5,
    flexWrap: 'nowrap',
  },
});
