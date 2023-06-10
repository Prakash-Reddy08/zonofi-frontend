import React, { useContext } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import SummaryCard from '../summary-card/summary-card';
/* eslint-disable-next-line */
export interface SummaryCardHeaderProps {
  heading?: string;
  totalOrders?: string;
  totalOrderValue?: string;
  totalAmountSaved?: string;
  totalInvoiceValue?: string;
  totalInvoiceQty?: string;
}

export const SummaryCardHeader: React.FC<SummaryCardHeaderProps> = ({
  heading,
  totalOrders,
  totalOrderValue,
  totalAmountSaved,
  totalInvoiceValue,
  totalInvoiceQty,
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
      heading: 'Total Invoice Value',
      value: totalInvoiceValue,
      color: theme.text.primary,
    },
    {
      heading: 'Total Invoiced Qty',
      value: totalInvoiceQty,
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
          <View style={{ marginRight: index === cards.length - 1 ? 10 : 15 }}>
            <SummaryCard heading={x.heading} value={x?.value} color={x.color} />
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
    height: 100,
    flexDirection: 'row',
    paddingLeft: 10,
  },
  heading: {
    fontSize: 24,
  },
});

export default SummaryCardHeader;
