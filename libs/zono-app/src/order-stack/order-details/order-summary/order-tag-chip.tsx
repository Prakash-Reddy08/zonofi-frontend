import { colors, globalStyles } from '../../../styles';
import React from 'react';
import { Text } from 'react-native';

interface Props {
  tagName: string;
}

export const OrderTagChip: React.FC<Props> = ({ tagName }) => {
  return (
    <Text
      style={[
        globalStyles.ttHovesMedium10,
        globalStyles.borderWidth1,
        globalStyles.borderR45,
        globalStyles.pH12,
        globalStyles.pV2,
        {
          color: colors['lightTheme'].disabledGrey,
          borderColor: colors['lightTheme'].pineGreen,
        },
      ]}
    >
      {tagName}
    </Text>
  );
};
