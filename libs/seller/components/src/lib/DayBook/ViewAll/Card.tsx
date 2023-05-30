import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import { ThemeContext } from '@zonofi/shared';

const Card = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const { title, color = theme.status.success, amount } = props;

  const titles = [
    'Team Members',
    'Customers',
    'Invoices Due',
    'No of Routes',
    'Invoices',
    'No of Invoices',
    'Total Customers',
    'Total Invoices',
  ].includes(title);

  return (
    <View
      style={[
        styles.summaryCardContainer,
        {
          backgroundColor: theme.table.card,
          borderColor: theme.table.highlight,
        },
      ]}
    >
      <Text style={[styles.summaryTitle, { color: theme.text.primary }]}>
        {title}
      </Text>
      {titles ? (
        <Text style={[styles.summaryAmount, { color: color }]}>
          {amount ?? 0}
        </Text>
      ) : (
        <Text style={[styles.summaryAmount, { color: color }]}>
          <sup>₹</sup>
          {props.amount
            ? (+props.amount)
                .toFixed(2)
                .toString()
                .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
            : '0.00'}
        </Text>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  summaryCardContainer: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: '15.78vw',
    height: '100%',
    minHeight: 60,
    borderRadius: 6,
    paddingLeft: 15,
    borderStyle: 'solid',
    borderWidth: 1,
    paddingVertical: 15,
    marginRight: 20,
  },
  summaryTitle: {
    color: Colors.zonoWhite,
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.5),
  },
  summaryAmount: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1),
    paddingTop: 3,
  },
});
export default Card;
