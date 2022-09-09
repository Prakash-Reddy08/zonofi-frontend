import React from 'react';
import { View, Text } from 'react-native';
import { Colors } from '../colors';
import { getPaymentSummaryCardType } from '../helpers/helpers';
//Todo
import { RFPercentage } from 'react-native-responsive-fontsize';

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
        backgroundColor: Colors.zonoPrimaryDark,
        borderRadius: 6,
        paddingLeft: 15,
        borderColor: getBorderColor(selectedId, summaryType),
        borderStyle: 'solid',
        borderWidth: 1,
        paddingVertical: 15,
      }}
    >
      <Text
        style={{
          color: 'white',
          fontFamily: 'Fira Sans',
          fontSize: RFPercentage(1.5),
        }}
      >
        {getPaymentSummaryCardType(summaryType).text}
      </Text>
      <Text
        style={{
          color: getPaymentSummaryCardType(summaryType).color,
          fontFamily: 'Fira Sans',
          fontSize: RFPercentage(1),
          paddingTop: 3,
        }}
      >
        ₹
        {amount
          ? (+amount)
              .toFixed(2)
              .toString()
              .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')
          : '0.00'}
      </Text>
    </View>
  );
};

const getBorderColor = (id: string, summaryType: string) => {
  if (id === summaryType) {
    return Colors.zonoNeonGreen;
  } else {
    return '#1b1c24';
  }
};

export default SummaryCard;
