import React from 'react';
import { View, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { currencyFormat } from '@zonofi/seller-helpers';

interface OrderSummaryProps {
  summaryData: any;
}
const Colors = {
  zonoDarkGrey: '#9295A5',
  zonoMidnightGrety: '#292933',
  zonoWhite: '#FFFFFF',
  zonoPrimaryDark: '#21222B',
  zonoMidnightSkyBackground: '#34353E',
  zonoBrightRed: '#E85B49',
  zonoMellowYellow: '#D59351',
  zonoChristmasGreen: '#00C17F',
  zonoNeonGreen: '#64E6BA',
  zonoBlack: '#000000',
  zonoBlackishShade: '#131419',
  zonoBlurGrey: '#585A6E',
  zonoSuccessGreen: '#1EC17F',
};

const OrderSummary: React.FC<OrderSummaryProps> = ({ summaryData }) => {
  const SummaryCard = (label, value, isAmount = true) => {
    return (
      <View style={styles.summaryCardView}>
        <Text style={styles.labelStyles}>{label}</Text>
        <Text style={styles.amountStyles}>{value}</Text>
      </View>
    );
  };
  return (
    <View style={styles.summarView}>
      {SummaryCard('Total SKU Count', 0)}
      <View style={styles.summaryCardLine} />
      {SummaryCard('Order Value', 0, false)}
      <View style={styles.summaryCardLine} />
      {SummaryCard('Discount', 0)}
      <View style={styles.summaryCardLine} />
      {SummaryCard('Total Order Value', 0)}
      <View style={styles.summaryCardLine} />
      {SummaryCard('TAX', 0)}
      <View style={styles.summaryCardLine} />
      {SummaryCard('Net Order Value', 0)}
    </View>
  );
};

const styles = EStyleSheet.create({
  summarView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: '#2D2F39',
    borderRadius: 6,
    width: '100%',
    height: '100%',
  },
  summaryCardLine: {
    height: 30,
    width: 2,
    backgroundColor: Colors.zonoDarkGrey,
  },
  summaryCardView: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  labelStyles: {
    color: Colors.zonoDarkGrey,
    fontFamily: 'Fira Sans',
    fontSize: 12,
  },
  amountStyles: {
    color: Colors.zonoWhite,
    fontFamily: 'Fira Sans',
    fontSize: 20,
  },
});
export default OrderSummary;
