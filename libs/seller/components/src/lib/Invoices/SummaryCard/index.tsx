import React, { useContext } from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../colors';
import { getPaymentSummaryCardType } from '../helpers/helpers';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { currencyFormat } from '@zonofi/seller-helpers';
import { Theme, ThemeContext, colors } from '@zonofi/shared';
import { text } from 'stream/consumers';

interface SummaryCardProps {
  summaryType: string;
  amount: string;
  selectedId?: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({
  summaryType,
  amount,
  selectedId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        width: '15.78vw',
        height: '5rem',
        minHeight: '3.5rem',
        backgroundColor: theme.table.linearGradient.primary,
        borderRadius: 6,
        paddingLeft: 15,
        borderColor: getBorderColor(selectedId, summaryType, theme),
        borderStyle: 'solid',
        borderWidth: 1,
        paddingVertical: 15,
      }}
    >
      <Text
        style={{
          color: theme.text.primary,
          fontFamily: 'Fira Sans',
          fontSize: 12,
        }}
      >
        {getPaymentSummaryCardType(summaryType).text}
      </Text>
      <Text
        style={{
          color: getPaymentSummaryCardType(summaryType).color,
          fontFamily: 'Fira Sans',
          fontSize: 20,
          paddingTop: 3,
          fontWeight: 'bold',
        }}
      >
        {currencyFormat.format(Number(amount) ?? 0)}
      </Text>
    </View>
  );
};

const getBorderColor = (id: string, summaryType: string, theme: Theme) => {
  if (id === summaryType) {
    return theme.text.secondary;
  } else {
    return theme.table.linearGradient.primary;
  }
};

export default SummaryCard;
