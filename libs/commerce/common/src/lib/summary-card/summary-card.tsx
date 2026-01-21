import { ThemeContext, TogglePopUp } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import './summary-card-style.css';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';

/* eslint-disable-next-line */
export interface SummaryCardProps {
  heading: string;
  value: string;
  color: string;
  fontSize?: number;
  containerStyles?: any;
  module?: string;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({
  heading,
  value,
  color,
  fontSize,
  containerStyles,
  module,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isNotCurrency = [
    'Total Orders',
    'Total Invoiced Qty',
    'Mapping',
    'Auto Mapping',
    'Manual Mapping',
  ].includes(heading);

  const isMajorCurrency = module ? ['Ledger'].includes(module) : false;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.enableEdit ? 'rgb(45, 47, 57)' : theme.primary,
        },
        containerStyles,
      ]}
    >
      <Text
        style={[
          styles.heading,
          {
            fontFamily: theme.fontConfig.regular.fontFamily,
            color: theme.text.primary,
            fontSize,
          },
        ]}
        nativeID="summary-card-header-text"
      >
        {heading}
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text
          style={[
            {
              color: color,
              fontFamily: theme.fontConfig.bold.fontFamily,
              marginRight: 4,
              fontSize,
              display: 'flex',
              alignItems: 'center',
            },
          ]}
          nativeID="summary-card-value-text"
        >
          {isNotCurrency
            ? value
            : Number(value) < 0
              ? `${
                  module === 'Ledger' && heading === 'Opening Balance'
                    ? 'CR ' // For Opening Balance: API gives Credits-Debits (negative means Debits > Credits), show CR
                    : module === 'Ledger' && heading === 'Closing Balance'
                      ? 'CR '
                      : ''
                }${getCalculatedAmount(
                  Math.abs(Number(value)).toString(),
                  isMajorCurrency
                )}`
              : `${
                  module === 'Ledger' && heading === 'Opening Balance'
                    ? 'DR ' // For Opening Balance: API gives Credits-Debits (positive means Credits > Debits), but we interpret as Debits-Credits, so show DR
                    : module === 'Ledger' && heading === 'Closing Balance'
                      ? 'DR '
                      : ''
                }${getCalculatedAmount(Math.abs(Number(value)), isMajorCurrency)}`}
          {isNotCurrency ? null : (
            <TogglePopUp
              heading={heading}
              value={getFormattedAmount(Number(value), isMajorCurrency)}
            />
          )}
        </Text>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    justifyContent: 'center',
    minWidth: 190,
    backgroundColor: 'white',
    borderRadius: 4,
    height: 80,
    paddingHorizontal: 15,
    shadowColor: '#ccc',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 3,
  },
  heading: {
    color: '#808285',
  },
});

export default SummaryCard;
