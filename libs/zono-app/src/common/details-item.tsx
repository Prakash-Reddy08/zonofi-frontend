import React from 'react';
import { View, Text, StyleProp, TextStyle } from 'react-native';
import { colors, globalStyles } from '../styles';

export interface DetailsItemProps {
  header?: string;
  value: string;
  headerColor?: string;
  valueColor?: string;
  headerStyle?: StyleProp<TextStyle>;
  valueStyle?: StyleProp<TextStyle>;
}

export const DetailsItem: React.FC<DetailsItemProps> = ({
  header,
  value,
  headerColor = colors['lightTheme'].textPrimary,
  valueColor = colors['lightTheme'].textSecondary,
  headerStyle = globalStyles.poppinMedium10,
  valueStyle = globalStyles.poppinSemiBold10,
}) => {
  return (
    <View style={[globalStyles.flexRowAlCenter]}>
      {header && (
        <Text
          style={[
            globalStyles.pR4,
            headerStyle,
            {
              color: headerColor,
            },
          ]}
        >
          {header}
        </Text>
      )}
      <Text
        style={[
          valueStyle,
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
