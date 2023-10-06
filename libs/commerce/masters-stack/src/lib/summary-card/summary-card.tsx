import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import './summary-card-style.css';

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
        nativeID="summary-card-header-text"
      >
        {heading}
      </Text>
      <Text
        style={[{ color: color, fontFamily: theme.fontConfig.bold.fontFamily }]}
        nativeID="summary-card-value-text"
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
    color: '#808285',
  },
});

export default SummaryCard;
