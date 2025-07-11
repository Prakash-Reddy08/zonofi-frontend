import React from 'react';
import { TouchableOpacity, View, TextStyle, ViewStyle } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { ACTUAL_WIDTH } from '../constants';
import { Text } from '../common';

interface DualButtonRowProps {
  leftButtonText: string;
  leftButtonStyle?: ViewStyle;
  leftTextStyle?: TextStyle;
  leftOnPress: () => void;
  leftButtonLoader?: boolean;
  rightButtonText: string;
  rightButtonStyle?: ViewStyle;
  rightTextStyle?: TextStyle;
  rightOnPress: () => void;
  rightButtonLoader?: boolean;
}

export const DualButtonRow: React.FC<DualButtonRowProps> = ({
  leftButtonText = '',
  leftButtonStyle,
  leftTextStyle,
  leftOnPress = () => {},
  leftButtonLoader = false,
  rightButtonText = '',
  rightButtonStyle,
  rightTextStyle,
  rightOnPress = () => {},
  rightButtonLoader = false,
}) => {
  return (
    <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          globalStyles.pV15,
          globalStyles.borderRd10,
          globalStyles.borderWidth1,
          {
            borderColor: colors['lightTheme'].black,
            backgroundColor: colors['lightTheme'].cloudedPearl,
            width: ACTUAL_WIDTH * 0.44,
            ...leftButtonStyle,
          },
        ]}
        onPress={leftOnPress}
      >
        {leftButtonLoader ? (
          <ActivityIndicator
            size={'small'}
            color={colors['lightTheme'].black}
          />
        ) : (
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.textAlignCenter,
              { color: colors['lightTheme'].black },
              leftTextStyle,
            ]}
          >
            {leftButtonText}
          </Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          globalStyles.pV15,
          globalStyles.borderRd10,
          {
            backgroundColor: colors['lightTheme'].black,
            width: ACTUAL_WIDTH * 0.44,
            ...rightButtonStyle,
          },
        ]}
        onPress={rightOnPress}
      >
        {rightButtonLoader ? (
          <ActivityIndicator
            size={'small'}
            color={colors['lightTheme'].white}
          />
        ) : (
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.textAlignCenter,
              { color: colors['lightTheme'].white },
              rightTextStyle,
            ]}
          >
            {rightButtonText}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};
