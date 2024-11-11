import React from 'react';
import {
  TouchableOpacity,
  StyleProp,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from './text';

interface FloatingButtonProps {
  viewStyle?: StyleProp<ViewStyle>;
  iconComponent: JSX.Element;
  title: string;
  titleStyle?: StyleProp<TextStyle>;
  onFloatingButtonPress?: () => void;
}

export const FloatingButton: React.FC<FloatingButtonProps> = ({
  viewStyle,
  iconComponent,
  title,
  titleStyle,
  onFloatingButtonPress,
}) => {
  return (
    <View
      style={[
        viewStyle,
        globalStyles.posAbsolute,
        globalStyles.posBottom30,
        globalStyles.posRight20,
      ]}
    >
      <TouchableOpacity
        onPress={onFloatingButtonPress}
        activeOpacity={0.7}
        accessibilityRole="button"
        style={[
          globalStyles.flexRowAlCenterJcCenter,
          globalStyles.borderRd32,
          globalStyles.pV6,
          globalStyles.pH20,
          {
            backgroundColor: colors['lightTheme'].black,
          },
        ]}
      >
        {iconComponent}
        <Text
          style={[
            titleStyle,
            globalStyles.ttHovesMedium18,
            globalStyles.mL6,
            globalStyles.mT4,
            {
              color: colors['lightTheme'].white,
            },
          ]}
        >
          {title}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
