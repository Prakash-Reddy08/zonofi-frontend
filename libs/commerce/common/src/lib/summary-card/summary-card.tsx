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
}

export const SummaryCard: React.FC<SummaryCardProps> = ({
  heading,
  value,
  color,
  fontSize,
  containerStyles,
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
            },
          ]}
          nativeID="summary-card-value-text"
        >
          {heading === 'Total Orders' ||
          heading === 'Total Invoiced Qty' ||
          heading === 'Mapping' ||
          heading === 'Auto Mapping' ||
          heading === 'Manual Mapping'
            ? value
            : Number(value) < 0
              ? `-${getCalculatedAmount(Math.abs(Number(value)).toString(), true)}`
              : getCalculatedAmount(value, true)}
          {heading === 'Total Orders' ||
            (heading === 'Total Invoiced Qty' ||
            heading === 'Mapping' ||
            heading === 'Auto Mapping' ||
            heading === 'Manual Mapping' ? null : (
              <TogglePopUp
                heading={heading}
                value={getFormattedAmount(Number(value), true)}
              />
            ))}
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
