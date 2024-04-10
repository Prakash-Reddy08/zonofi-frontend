import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from 'react-native';
import React from 'react';
import { ACTUAL_HEIGHT } from '../constants';

interface EmptyStateProps {
  headerText: string;
  icon: React.ReactNode;
  subHeaderText?: string;
}

export const EmptyStateView: React.FC<EmptyStateProps> = ({
  headerText,
  icon,
  subHeaderText,
}) => {
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.m8,
        globalStyles.borderRd8,
        globalStyles.pH30,
        globalStyles.pV20,
        globalStyles.flexColAlCenterJcFlexStart,
        {
          backgroundColor: colors['lightTheme'].background,
          height: ACTUAL_HEIGHT,
        },
      ]}
    >
      <View style={[globalStyles.pV16]}>{icon}</View>
      <Text
        style={[
          globalStyles.poppinSemiBold16,
          globalStyles.textAlignCenter,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {headerText}
      </Text>
      {subHeaderText && (
        <Text
          style={[
            globalStyles.poppinMedium12,
            globalStyles.textAlignCenter,
            globalStyles.pV8,
            { color: colors['lightTheme'].textSecondary },
          ]}
        >
          {subHeaderText}
        </Text>
      )}
    </View>
  );
};
