import React from 'react';
import { View, Text } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { Strings } from '../../constants';

interface ProductStatusBadge {
  enabled: boolean;
}
export const ProductStatusBadge: React.FC<ProductStatusBadge> = ({
  enabled,
}) => {
  const backgroundColor = enabled
    ? colors['lightTheme'].powderMint
    : colors['lightTheme'].blushPeach;
  const textColor = enabled
    ? colors['lightTheme'].verdantGreen
    : colors['lightTheme'].darkRedOchre;
  const label = enabled ? Strings.ACTIVE : Strings.INACTIVE;

  return (
    <View
      style={[
        globalStyles.p4,
        globalStyles.borderRd4,
        globalStyles.alignSelfFlexStart,
        globalStyles.mT4,
        { backgroundColor },
      ]}
    >
      <Text style={[globalStyles.ttHovesRegular10, { color: textColor }]}>
        {label}
      </Text>
    </View>
  );
};
