import {
  StyleProp,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { colors, globalStyles } from '../styles';
import React from 'react';
import { Text } from './text';
import { Strings } from '../constants';

interface EmptyStateProps {
  headerText: string;
  icon?: React.ReactNode;
  isIcon?: boolean;
  subHeaderText?: string;
  backGroundColor?: string;
  isShowButton?: boolean;
  onButtonPress?: () => void;
  subHeaderStyle?: StyleProp<TextStyle>;
  headerStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
}

export const EmptyStateView: React.FC<EmptyStateProps> = ({
  headerText,
  icon,
  isIcon = true,
  subHeaderText,
  backGroundColor,
  isShowButton = false,
  onButtonPress,
  headerStyle,
  subHeaderStyle,
  containerStyle,
}) => {
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.borderRd8,
        globalStyles.pH30,
        globalStyles.pV20,
        globalStyles.flexColAlCenterJcFlexStart,
        {
          backgroundColor: backGroundColor ?? colors['lightTheme'].background,
        },
        containerStyle,
      ]}
    >
      {isIcon && <View style={[globalStyles.pV16]}>{icon}</View>}
      <Text
        style={[
          globalStyles.ttHovesDemiBold16,
          globalStyles.textAlignCenter,
          { color: colors['lightTheme'].textPrimary },
          headerStyle,
        ]}
      >
        {headerText}
      </Text>
      {subHeaderText && (
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            globalStyles.textAlignCenter,
            globalStyles.pV8,
            { color: colors['lightTheme'].textSecondary },
            subHeaderStyle,
          ]}
        >
          {subHeaderText}
        </Text>
      )}
      {isShowButton && (
        <TouchableOpacity
          activeOpacity={0.7}
          style={[
            globalStyles.pH28,
            globalStyles.pV14,
            globalStyles.borderRd12,
            globalStyles.mT24,
            {
              backgroundColor: colors['lightTheme'].black,
            },
          ]}
          onPress={() => {
            onButtonPress?.();
          }}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              {
                color: colors['lightTheme'].white,
              },
            ]}
          >
            {Strings.ADD_PRODUCTS.slice(0, -1)}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
