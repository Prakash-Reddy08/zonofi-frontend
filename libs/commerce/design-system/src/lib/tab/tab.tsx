import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { StyleSheet, Text, StyleProp, ViewStyle, View } from 'react-native';

/* eslint-disable-next-line */
export interface TabProps {
  value: string;
  style?: StyleProp<ViewStyle>;
  selected: boolean;
}

export const Tab: React.FC<TabProps> = ({ value, style, selected }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={
        style
          ? style
          : {
              borderColor: selected ? '#5281B0' : '#DFE0E040',
            }
      }
    >
      <Text
        style={{
          color: selected ? '#5281B0' : '#808285',
          fontFamily: theme.fontConfig.bold.fontFamily,
        }}
      >
        {value}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({});

export default Tab;
