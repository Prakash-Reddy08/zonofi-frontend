import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from 'react-native';
import React from 'react';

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
        globalStyles.p12,
        globalStyles.flexColAlCenterJcCenter,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      {icon}
      <Text
        style={[
          globalStyles.poppinSemiBold16,
          globalStyles.textAlignCenter,
          { color: colors['lightTheme'].black },
        ]}
      >
        {headerText}
      </Text>
      {subHeaderText && <Text>{subHeaderText}</Text>}
    </View>
  );
};
