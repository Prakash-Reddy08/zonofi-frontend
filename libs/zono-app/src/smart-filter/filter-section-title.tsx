import React from 'react';
import { Text } from 'react-native';
import { colors, globalStyles } from '../styles';

interface FilterViewTitleProps {
  title: string;
}

export const FilterViewTitle: React.FC<FilterViewTitleProps> = ({ title }) => {
  return (
    <Text
      style={[
        globalStyles.ttHovesDemiBold12,
        globalStyles.mV8,
        globalStyles.letterSpaceOneAndtwoTenth,
        { color: colors['lightTheme'].textPrimary },
      ]}
    >
      {title?.toUpperCase()}
    </Text>
  );
};
