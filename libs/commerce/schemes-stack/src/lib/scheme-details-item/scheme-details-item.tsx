/* eslint-disable-next-line */
import { View, Text, StyleSheet, TextStyle, StyleProp } from 'react-native';
import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
export interface SchemeDetailsItemProps {
  heading: string;
  value: string;
  textStyles?: StyleProp<TextStyle>;
}

export const SchemeDetailsItem: React.FC<SchemeDetailsItemProps> = ({
  heading,
  value,
  textStyles,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.heading,
          {
            fontFamily: theme.fontConfig.bold.fontFamily,
            color: theme.text.primary,
            opacity: 0.5,
          },
        ]}
      >
        {heading}
      </Text>
      <Text
        style={[
          styles.value,
          {
            fontFamily: theme.fontConfig.regular.fontFamily,
            color: theme.text.primary,
          },
          textStyles,
        ]}
      >
        {value}
      </Text>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    // alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
    marginVertical: 25,
  },
  heading: {
    fontSize: 12,
    paddingBottom: 6,
  },
  value: {
    fontSize: 16,
  },
});

export default SchemeDetailsItem;
