import { currencyFormat } from '@zonofi/seller-helpers';
import React from 'react';
import { Text, View } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';

const Summaryinfo = ({ label, amount, textLabel, balance }) => {
  return (
    <View style={styles.summaryCardView}>
      <Text style={{ ...textLabel }}>{label}</Text>
      <Text style={[styles.marginTopThree, { ...balance }]}>
        {amount ? currencyFormat.format(amount) : '-'}
      </Text>
    </View>
  );
};
const styles = EStyleSheet.create({
  marginTopThree: { marginTop: 6 },
  summaryCardView: { flexDirection: 'column', alignItems: 'center' },
});
export default Summaryinfo;
