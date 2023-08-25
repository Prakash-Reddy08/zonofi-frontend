import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import React from 'react';

const ICON_SIZE = 70;
interface EmptyStateProps {
  actionHandler?: () => void;
  buttonComponent?: React.ReactNode;
  headerText: string;
  icon: React.ReactNode;
  subHeaderText?: string;
}

export const EmptyStateView: React.FC<EmptyStateProps> = ({
  actionHandler,
  buttonComponent,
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
          { color: colors['lightTheme'].black, textAlign: 'center' },

        ]}
      >
        {headerText}
      </Text>
      {subHeaderText && <Text>{subHeaderText}</Text>}
      {buttonComponent && buttonComponent}
    </View>
  );
};
