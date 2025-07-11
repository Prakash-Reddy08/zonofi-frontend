import React from 'react';
import { View } from 'react-native';
import { Text } from '../../../common';
import { globalStyles, colors } from '../../../styles';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
}) => (
  <View>
    <Text
      style={[
        globalStyles.ttHovesDemiBold10,
        globalStyles.letterSpaceOneAndtwoTenth,
        { color: colors.lightTheme.secondaryBlack },
      ]}
    >
      {title}
    </Text>
    <Text
      style={[
        globalStyles.ttHovesRegular12,
        globalStyles.mT6,
        { color: colors.lightTheme.darkGrey },
      ]}
    >
      {subtitle}
    </Text>
  </View>
);
