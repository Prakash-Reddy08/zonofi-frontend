/* eslint-disable-next-line */
import { View, Text, StyleSheet } from 'react-native';
import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
export interface SchemeDetailsItemProps {
  heading: string;
  value: string;
}

export const SchemeDetailsItem: React.FC<SchemeDetailsItemProps> = ({
  heading,
  value,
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
            // color: theme.text.primary,
            color: '#1D1D2266',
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
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
    marginVertical: 25,
  },
  heading: {
    fontSize: 12,
    paddingBottom: 12,
  },
  value: {
    fontSize: 16,
  },
});

export default SchemeDetailsItem;
