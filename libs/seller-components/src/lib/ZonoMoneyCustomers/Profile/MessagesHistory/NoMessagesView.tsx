import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import WarningIcon from '../../../../Assets/warningSymbol.svg';
import { Colors } from '../../colors';

export const NoMessagesView = () => {
  return (
    <View style={styles.container}>
      <View style={styles.imgContainer}>
        <img src={WarningIcon} />
      </View>
      <Text style={styles.textStyle}>
        The SMS history of the customer is not yet available
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: '10%',
    width: '50%',
    alignSelf: 'center',
  },
  imgContainer: { padding: '2%' },
  textStyle: {
    color: Colors.zonoDarkGrey,
    fontSize: 12,
    fontFamily: 'Fira Sans',
    textAlign: 'center',
    lineHeight: 16,
  },
});
