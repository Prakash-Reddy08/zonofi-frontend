import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { Strings } from '../../constants';
import { Text } from '../../common';

export const ForwardMessageView: React.FC = () => {
  return (
    <View style={[globalStyles.flexRow]}>
      <SVGS.ForwardGray />
      <Text
        style={[
          globalStyles.ttHovesRegular14,
          {
            color: colors['lightTheme'].textSecondary,
            fontStyle: 'italic',
          },
        ]}
      >
        {Strings.FORWARDED}{' '}
      </Text>
    </View>
  );
};
