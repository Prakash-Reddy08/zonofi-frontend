import React, { useContext } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import SummaryCard from '../summary-card/summary-card';
/* eslint-disable-next-line */

interface Cards {
  heading: string;
  value: string | number;
  color: string;
}
export interface SummaryCardHeaderProps {
  heading: string;
  cards: Cards[];
  extraCard?: React.ReactNode;
}

export const SummaryCardHeader: React.FC<SummaryCardHeaderProps> = ({
  heading,
  cards,
  extraCard,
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
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          },
        ]}
      >
        {heading}
      </Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {extraCard && extraCard}
        {cards.map((x, index) => (
          <View style={{ marginLeft: 10 }} key={index}>
            <SummaryCard
              heading={x?.heading}
              value={x?.value?.toString()}
              color={x?.color ?? theme.text.primary}
            />
          </View>
        ))}
      </View>
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginVertical: 8,
  },
  heading: {
    fontSize: 20,
    paddingLeft: 12
  },
});

export default SummaryCardHeader;
