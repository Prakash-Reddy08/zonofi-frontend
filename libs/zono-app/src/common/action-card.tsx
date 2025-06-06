import React, { useMemo } from 'react';
import {
  Pressable,
  StyleProp,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { Divider, ActivityIndicator } from 'react-native-paper';
import { Text } from '../common';
import { colors, globalStyles } from '../styles';
import { isString } from 'lodash';

type ActionButtonVariant = 'filled' | 'outlined' | 'inlined';

interface ActionCardProps {
  leftIcon: React.ReactNode;
  rightIcon?: boolean | React.ReactNode;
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
  rightIcon = false,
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

    if (actionButtonVariant === 'inlined') {
      return {
        backgroundColor: colors['lightTheme'].white,
        color: colors['lightTheme'].lynxBlue,
        borderColor: colors['lightTheme'].white,
      };
    }

    return {
      backgroundColor: colors['lightTheme'].black,
      color: colors['lightTheme'].white,
      borderColor: colors['lightTheme'].transparent,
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
              globalStyles.flexRowAlCenter,
              globalStyles.gap2,
              globalStyles.alCentJcCenter,
              globalStyles.borderRd24,
              globalStyles.pV8,
              globalStyles.pH8,
              globalStyles.borderWidth1,
              { backgroundColor, borderColor },
            ]}
          >
            {isLoading ? (
              <ActivityIndicator color={color} size={'small'} />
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
            {!!rightIcon && rightIcon}
          </TouchableOpacity>
        )}
      </Pressable>
    </View>
  );
};
