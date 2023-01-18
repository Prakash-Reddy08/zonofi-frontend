import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Text, View } from 'react-native';
const ProductFeaturesItem = (props) => {
  const { domain, domainValue } = props;
  return (
    <View style={styles.header}>
      <Text style={styles.domain}>{domain}</Text>
      <Text style={styles.domainValue}>{domainValue}</Text>
    </View>
  );
};

const styles = EStyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: '1%',
    paddingHorizontal: '1%',
  },
  domain: {
    fontFamily: 'Fira Sans,Regular',
    fontSize: 12,
    color: '#FFFFFF',
  },
  domainValue: {
    fontFamily: 'Fira Sans,Medium',
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});

export default ProductFeaturesItem;
