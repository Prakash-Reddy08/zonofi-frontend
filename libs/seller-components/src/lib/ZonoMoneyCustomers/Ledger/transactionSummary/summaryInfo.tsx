import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';

const Summaryinfo = ({ label, amount, textLabel, balance }) => {
  return (
    <View style={styles.summaryCardView}>
      <Text style={{ ...textLabel }}>{label}</Text>
      <Text style={[styles.marginTopThree, { ...balance }]}>{amount}</Text>
    </View>
  );
};
const styles = EStyleSheet.create({
  marginTopThree: { marginTop: 6 },
  summaryCardView: { flexDirection: 'column', alignItems: 'center' },
});
export default Summaryinfo;
