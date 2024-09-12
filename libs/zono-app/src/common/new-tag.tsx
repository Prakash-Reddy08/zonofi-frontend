import React from 'react';
import { View, StyleProp, TextStyle, ViewStyle } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import { Text } from './text';
import { camelCase, startCase } from 'lodash';

interface Props {
  textFontStyle?: StyleProp<TextStyle>;
  containerStyle?: StyleProp<ViewStyle>;
}
export const NewTag: React.FC<Props> = ({
  textFontStyle = globalStyles.ttHovesMedium10,
  containerStyle,
}) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcCenter,
        globalStyles.pH4,
        globalStyles.borderRd4,
        globalStyles.mL10,
        {
          backgroundColor: colors['lightTheme'].lightLimeGreen,
        },
        containerStyle,
      ]}
    >
      {/* <SVGS.New /> */}
      <Text
        style={[
          textFontStyle,
          // globalStyles.mL4,
          { color: colors['lightTheme'].secondaryBlack },
        ]}
      >
        {Strings.NEW}
      </Text>
    </View>
  );
};
