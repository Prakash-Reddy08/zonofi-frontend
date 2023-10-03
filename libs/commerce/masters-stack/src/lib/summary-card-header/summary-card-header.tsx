import React, { useContext } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import SummaryCard from '../summary-card/summary-card';
/* eslint-disable-next-line */

interface Cards{
  heading:string,
  value:string,
  color:string,
}
export interface SummaryCardHeaderProps {
  heading: string;
  cards:Cards[];
  extraCard?: React.ReactNode;
}

export const SummaryCardHeader: React.FC<SummaryCardHeaderProps> = ({
  heading,
  cards,
  extraCard
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.heading,
          {
            color: theme.text.primary,
            fontFamily: theme.fontConfig.bold.fontFamily,
          },
        ]}
      >
        {heading}
      </Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {extraCard && extraCard}
        {cards.map((x, index) => (
          <View style={{ marginLeft: index === cards.length - 1 ? 10 : 15 }} key={index}>
            <SummaryCard
              heading={x.heading}
              value={x.value}
              color={x.color ?? theme.text.primary}
            />
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 8
  },
  heading: {
    fontSize: 24,
  },
});

export default SummaryCardHeader;
