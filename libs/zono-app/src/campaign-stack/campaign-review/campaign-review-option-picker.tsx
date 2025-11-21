import React from 'react';
import { View, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Text } from '../../common';
import { ACTUAL_WIDTH } from '../../constants';

interface CampaignReviewOptionPickerProps {
  title: string;
  leftText: string;
  rightText?: string;
  onLeftPress: () => void;
  onRightPress?: () => void;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  leftViewStyle?: ViewStyle;
  rightViewStyle?: ViewStyle;
  leftTextStyle?: TextStyle;
  rightTextStyle?: TextStyle;
}

export const CampaignReviewOptionPicker: React.FC<
  CampaignReviewOptionPickerProps
> = ({
  title,
  leftText,
  rightText,
  onLeftPress,
  onRightPress,
  leftIcon,
  rightIcon,
  containerStyle,
  leftViewStyle,
  rightViewStyle,
  leftTextStyle,
  rightTextStyle,
}) => {
  return (
    <View style={[globalStyles.mV20, containerStyle]}>
      {/* Title */}
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          globalStyles.mB4,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {title}
      </Text>

      {/* Row */}
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        {/* Left Button */}
        <TouchableOpacity
          activeOpacity={0.7}
          style={[
            globalStyles.pV14,
            globalStyles.pH12,
            globalStyles.borderRd8,
            globalStyles.borderWidth1,
            globalStyles.flexRowAlCenter,
            globalStyles.gap10,
            {
              borderColor: colors['lightTheme'].textSecondary,
              width: ACTUAL_WIDTH * 0.48,
            },
            leftViewStyle,
          ]}
          onPress={onLeftPress}
        >
          {leftIcon}
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].black },
              leftTextStyle,
            ]}
          >
            {leftText}
          </Text>
        </TouchableOpacity>

        {/* Right Button */}
        {rightText && onRightPress && (
          <TouchableOpacity
            activeOpacity={0.7}
            style={[
              globalStyles.pV14,
              globalStyles.pH12,
              globalStyles.borderRd8,
              globalStyles.borderWidth1,
              globalStyles.flexRowAlCenter,
              globalStyles.gap10,
              { borderColor: colors['lightTheme'].textSecondary },
              rightViewStyle,
            ]}
            onPress={onRightPress}
          >
            {rightIcon}
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].black },
                rightTextStyle,
              ]}
            >
              {rightText}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};
