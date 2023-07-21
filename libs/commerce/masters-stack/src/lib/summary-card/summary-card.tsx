import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, StyleSheet, Text } from 'react-native';

/* eslint-disable-next-line */
export interface SummaryCardProps {
  heading: string;
  value: string;
  color: string;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({
  heading,
  value,
  color,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.enableEdit ? 'rgb(45, 47, 57)' : theme.primary,
        },
      ]}
    >
      <Text
        style={[
          styles.heading,
          {
            fontFamily: theme.fontConfig.regular.fontFamily,
            color: theme.text.primary,
          },
        ]}
      >
        {heading}
      </Text>
      <Text
        style={[
          styles.value,
          { color: color, fontFamily: theme.fontConfig.bold.fontFamily },
        ]}
      >
        {value}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    minWidth: 190,
    backgroundColor: 'white',
    borderRadius: 4,
    height: 80,
    paddingHorizontal: 15,
  },
  heading: {
    fontSize: 12,
    color: '#808285',
  },
  value: {
    fontSize: 20,
  },
});

export default SummaryCard;
