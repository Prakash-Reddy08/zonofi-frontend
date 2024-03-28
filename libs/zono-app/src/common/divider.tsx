import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';

interface Props {
  style?: StyleProp<ViewStyle>;
}

const Divider: React.FC<Props> = (props) => {
  return (
    <View
      style={[
        globalStyles.width100,
        {
          backgroundColor: colors.lightTheme.black,
          height: 1,
        },
        props?.style,
      ]}
    ></View>
  );
};

export default Divider;
