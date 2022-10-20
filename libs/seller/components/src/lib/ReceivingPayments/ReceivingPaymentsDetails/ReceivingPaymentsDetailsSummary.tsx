import React from 'react';
import { View, Text, Pressable, TouchableOpacity } from 'react-native';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';

interface ReceivingPaymentsDetailsSummaryProps {}

const ReceivingPaymentsDetailsSummary: React.FC<
  ReceivingPaymentsDetailsSummaryProps
> = () => {
  const details = (title, value) => {
    return (
      <View style={styles.detailsView}>
        <Text style={styles.titleStyle}>{title}</Text>
        <Text style={styles.valueStyle}>{value}</Text>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <View style={styles.leftView}>
        <View style={styles.textView}>
          {details('Receiving Date', '11th September 2022')}
          {details('RECEIVING AMOUNT', '₹ 65,000')}
          {details('CASHIER', 'Kanha Kumar')}
        </View>
        <View style={styles.textView}>
          {details('RECEIVING BY CASH', '₹ 14,000')}
          {details('RECEIVING BY CHEQUE', '₹ 12,000')}
          {details('RECEIVING BY UPI', '₹ 39,000')}
        </View>
      </View>
      <View style={styles.rightView}>
        <Text style={styles.rightViewTitle}>₹ 65,000</Text>
        <View style={styles.rightViewValueContainer}>
          <Text style={styles.rightViewValue}>TOTAL RECEIVING AMOUNTS</Text>
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.zonoPrimaryDark,
    borderRadius: 6,
    width: '100%',
    height: '100%',
    minHeight: '100px',
    padding: 20,
  },
  leftView: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '80%',
    height: '100%',
  },
  rightView: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '20%',
  },
  detailsView: {
    width: '25%',
  },
  textView: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  titleStyle: {
    fontSize: '12rem',
    lineHeight: '18rem',
    color: '#A1A3B3',
    fontFamily: 'Fira Sans',
    textTransform: 'uppercase',
    fontWeight: 'bold',
    letterSpacing: 1.2,
  },
  valueStyle: {
    fontSize: '14rem',
    lineHeight: '18rem',
    color: '#FFFFFF',
    fontFamily: 'Fira Sans',
  },
  rightViewTitle: {
    fontSize: '32rem',
    lineHeight: '38rem',
    color: '#E4E4E4',
    fontWeight: 'bold',
    fontFamily: 'Fira Sans',
  },
  rightViewValueContainer: {
    backgroundColor: '#2D2E38',
    borderRadius: 4,
    marginTop: 4,
    padding: 6,
  },
  rightViewValue: {
    fontSize: '12rem',
    lineHeight: '15rem',
    color: '#9295A5',
    fontWeight: 'bold',
    fontFamily: 'Fira Sans',
    letterSpacing: 1.2,
  },
});

export default ReceivingPaymentsDetailsSummary;
