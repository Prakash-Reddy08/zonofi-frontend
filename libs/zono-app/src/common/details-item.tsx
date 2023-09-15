import React from 'react';
import { View, Text, StyleProp, TextStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';

export interface DetailsItemProps {
  header?: string;
  value: string;
  headerColor?: string;
  valueColor?: string;
  headerStyle?: StyleProp<TextStyle>;
  valueStyle?: StyleProp<TextStyle>;
  bulletedItem?: boolean;
}

export const DetailsItem: React.FC<DetailsItemProps> = ({
  header,
  value,
  headerColor = colors['lightTheme'].textPrimary,
  valueColor = colors['lightTheme'].textSecondary,
  headerStyle = globalStyles.poppinMedium10,
  valueStyle = globalStyles.poppinSemiBold10,
  bulletedItem = false,
}) => {
  return (
    <View style={[globalStyles.flexRowAlCenter]}>
      {bulletedItem && <Icon name="dot-single" type="entypo" color="black" />}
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
