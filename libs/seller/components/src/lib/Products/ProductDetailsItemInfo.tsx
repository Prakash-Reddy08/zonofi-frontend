import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Text, View } from 'react-native';
const ProductDetailsItemInfo = (props) => {
  const { title, value } = props;
  return (
    <View style={styles.header}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

const styles = EStyleSheet.create({
  header: {
    justifyContent: 'center',
  },
  title: {
    fontFamily: 'Fira Sans,Medium',
    fontSize: 10,
    color: '#A1A3B3',
    letterSpacing: 1,
    paddingBottom: 6,
  },
  value: {
    fontFamily: 'Fira Sans,Regular',
    fontSize: 14,
    color: '#FFFFFF',
  },
});

export default ProductDetailsItemInfo;
