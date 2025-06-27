import React from 'react';
import { Text, View } from 'react-native';
import { colors, globalStyles } from '../../../styles';
import { SVGS } from '../../../assets';

interface Props {
  tagName: string;
}

export const OrderTagChip: React.FC<Props> = ({ tagName }) => {
  return (
    <View
      style={[
        globalStyles.borderWidth1,
        globalStyles.flexRowAlCenterJcCenter,
        globalStyles.pH4,
        globalStyles.pV2,
        globalStyles.borderRd6,
        { borderColor: colors['lightTheme'].ashGray },
      ]}
    >
      <View style={{ transform: [{ rotate: `90deg` }] }}>
        <SVGS.TagBlackSmall />
      </View>
      <Text
        style={[
          globalStyles.ttHovesRegular10,
          globalStyles.mL2,
          { color: colors['lightTheme'].black },
        ]}
      >
        {tagName}
      </Text>
    </View>
  );
};
