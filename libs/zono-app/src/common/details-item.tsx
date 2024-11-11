import React from 'react';
import { View, StyleProp, TextStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Text } from './text';

export interface DetailsItemProps {
  header?: string;
  value: string;
  icon?: JSX.Element;
  headerColor?: string;
  valueColor?: string;
  headerStyle?: StyleProp<TextStyle>;
  valueStyle?: StyleProp<TextStyle>;
  bulletedItem?: boolean;
}

export const DetailsItem: React.FC<DetailsItemProps> = ({
  header,
  value,
  icon,
  headerColor = colors['lightTheme'].textPrimary,
  valueColor = colors['lightTheme'].textSecondary,
  headerStyle = globalStyles.ttHovesMedium10,
  valueStyle = globalStyles.ttHovesDemiBold10,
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
      <View style={[globalStyles.flexRowAlCenter]}>
        {icon}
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
    </View>
  );
};
