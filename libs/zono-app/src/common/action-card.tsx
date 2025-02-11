import React, { useMemo } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { Divider } from 'react-native-paper';
import { Text } from '../common';
import { colors, globalStyles } from '../styles';
import { isString } from 'lodash';

type ActionButtonVariant = 'filled' | 'outlined';

interface ActionCardProps {
  leftIcon: React.ReactNode;
  onCardPress?: () => void;
  onActionPress?: () => void;
  isLoading?: boolean;
  actionButtonText?: string;
  actionButtonVariant?: ActionButtonVariant;
  primaryText: string | React.ReactNode;
  secondaryText: string;
  secondaryTextStyle?: StyleProp<TextStyle>;
  style?: ViewStyle;
  showDivider?: boolean;
}

export const ActionCard: React.FC<ActionCardProps> = ({
  leftIcon,
  onCardPress,
  onActionPress,
  isLoading = false,
  actionButtonText,
  actionButtonVariant = 'filled',
  primaryText,
  secondaryText,
  secondaryTextStyle = [
    globalStyles.ttHovesDemiBold12,
    { color: colors['lightTheme'].tertiaryTextBlack },
  ],
  style,
  showDivider = true,
}) => {
  const { backgroundColor, color, borderColor } = useMemo(() => {
    if (actionButtonVariant === 'outlined') {
      return {
        backgroundColor: colors['lightTheme'].white,
        color: colors['lightTheme'].black,
        borderColor: colors['lightTheme'].black,
      };
    }

    return {
      backgroundColor: colors['lightTheme'].black,
      color: colors['lightTheme'].white,
      borderColor: 'transparent',
    };
  }, [actionButtonVariant]);

  return (
    <View style={style}>
      {showDivider && (
        <Divider style={[globalStyles.divider, globalStyles.mB12]} />
      )}
      <Pressable
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pH16]}
        onPress={onCardPress}
      >
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
          {leftIcon}
          <View style={[globalStyles.flexRow]}>
            <View>
              {isString(primaryText) ? (
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold12,
                    { color: colors['lightTheme'].tertiaryTextBlack },
                  ]}
                >
                  {primaryText}
                </Text>
              ) : (
                primaryText
              )}
              {secondaryText && (
                <Text style={secondaryTextStyle}>{secondaryText}</Text>
              )}
            </View>
          </View>
        </View>
        {actionButtonText && (
          <TouchableOpacity
            onPress={onActionPress}
            disabled={isLoading}
            style={[
              globalStyles.alCentJcCenter,
              globalStyles.borderRd24,
              globalStyles.pV8,
              globalStyles.borderWidth1,
              { backgroundColor, borderColor, width: 86 },
            ]}
          >
            {isLoading ? (
              <ActivityIndicator color={color} />
            ) : (
              <Text
                style={[
                  globalStyles.textAlignCenter,
                  globalStyles.ttHovesDemiBold14,
                  { color },
                ]}
              >
                {actionButtonText}
              </Text>
            )}
          </TouchableOpacity>
        )}
      </Pressable>
    </View>
  );
};
