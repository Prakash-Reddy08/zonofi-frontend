/* eslint-disable-next-line */
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
// import { Colors } from './colors';

export const EmptyStateView = ({}) => {
  return (
    <View style={styles.container}>
      <View style={styles.imgContainer}>{/* <img src={link} /> */}</View>
      {/* <Text style={styles.textStyle}>{title}</Text> */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: '10%',
    alignSelf: 'center',
  },
  imgContainer: { padding: '2%' },
  textStyle: {
    // color: Colors.zonoDarkGrey,
    fontSize: 12,
    fontFamily: 'Fira Sans',
    textAlign: 'center',
    lineHeight: 16,
  },
});
