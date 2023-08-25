import React from 'react';
import { View, Text } from 'react-native';
import { colors, globalStyles } from '../styles';

export interface DetailsItemProps {
  header: string;
  value: string;
  headerColor?: string;
  valueColor?: string;
}

export const DetailsItem: React.FC<DetailsItemProps> = ({
  header,
  value,
  headerColor = colors['lightTheme'].textPrimary,
  valueColor = colors['lightTheme'].textSecondary,
}) => {
  return (
    <View style={[globalStyles.flexRowAlCenter]}>
      <Text
        style={[
          globalStyles.poppinMedium10,
          globalStyles.pR4,
          {
            color: headerColor,
          },
        ]}
      >
        {header}
      </Text>
      <Text
        style={[
          globalStyles.poppinSemiBold10,
          {
            color: valueColor,
          },
        ]}
      >
        {value}
      </Text>
    </View>
  );
};
