import React, { useContext } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import SummaryCard from '../summary-card/summary-card';
/* eslint-disable-next-line */
export interface SummaryCardHeaderProps {
  heading: string;
  totalOrders: string;
  totalOrderValue: string;
  totalAmountSaved: string;
  totalInvoicedValue: string;
  totalInvoicedQty: string;
}

export const SummaryCardHeader: React.FC<SummaryCardHeaderProps> = ({
  heading,
  totalOrders,
  totalOrderValue,
  totalAmountSaved,
  totalInvoicedValue,
  totalInvoicedQty,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const cards = [
    {
      heading: 'Total Order Value',
      value: totalOrderValue,
      color: theme.text.primary,
    },
    {
      heading: 'Total Amount Saved',
      value: totalAmountSaved,
      color: '#4F9E52',
    },
    {
      heading: 'Total Orders',
      value: totalOrders,
      color: theme.text.primary,
    },
    {
      heading: 'Total Invoiced Value',
      value: totalInvoicedValue,
      color: theme.text.primary,
    },
    {
      heading: 'Total Invoiced Qty',
      value: totalInvoicedQty,
      color: theme.text.primary,
    },
  ];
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
        {cards.map((x, index) => (
          <View style={{ marginLeft: index === cards.length - 1 ? 10 : 15 }} key={index}>
            <SummaryCard
              heading={x.heading}
              value={x.value}
              color={theme.text.primary}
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
    paddingBottom: 8,
  },
  heading: {
    fontSize: 24,
  },
});

export default SummaryCardHeader;
