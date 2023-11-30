import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import React from 'react';
import { Pressable, View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { Tooltip } from '@rneui/themed';
import { Strings } from '../constants';
import { ReturnTabIcon } from './return-tab-icon';
import { ComingSoonTooltipContent } from './coming-soon-tooltip-content';

interface ReturnTabBarItemProps {
  label: string;
  isFocused: boolean;
  options: BottomTabNavigationOptions;
  onLongPress: () => void;
}

const WIDTH = 150;
const HEIGHT = 100;

export const ReturnTabBarItem: React.FC<ReturnTabBarItemProps> = ({
  isFocused,
  label,
  options,
  onLongPress,
}) => {
  const [tooltipOpen, setTooltipOpen] = React.useState(false);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={isFocused ? { selected: true } : {}}
      accessibilityLabel={options.tabBarAccessibilityLabel}
      testID={options.tabBarTestID}
      onPress={() => {
        setTooltipOpen(true);
      }}
      onLongPress={onLongPress}
      style={[
        globalStyles.flex1,
        {
          borderTopColor: isFocused
            ? colors['lightTheme'].primary
            : colors['lightTheme'].secondary,
          borderTopWidth: 2,
          borderStyle: 'solid',
        },
      ]}
    >
      <Tooltip
        visible={tooltipOpen}
        onOpen={() => {
          setTooltipOpen(true);
        }}
        onClose={() => {
          setTooltipOpen(false);
        }}
        skipAndroidStatusBar={true}
        popover={<ComingSoonTooltipContent />}
        backgroundColor={colors['lightTheme'].cashyGreen}
      >
        <ReturnTabIcon isFocused={isFocused} label={label} />
      </Tooltip>
    </Pressable>
  );
};
