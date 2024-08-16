import React from 'react';
import { TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { camelCase, startCase } from 'lodash';
import { Text } from '../../common';

interface TooltipItemProps {
  onPress: () => void;
  color?: string;
  icon: JSX.Element;
  name: string;
}

export const TooltipItem: React.FC<TooltipItemProps> = ({
  icon,
  name,
  onPress,
  color,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        globalStyles.flexRowAlCenter,
        globalStyles.pV8,
        globalStyles.gap4,
      ]}
    >
      {icon}
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          { color: color || colors['lightTheme'].primaryTextBlack },
        ]}
      >
        {startCase(camelCase(name))}
      </Text>
    </TouchableOpacity>
  );
};
