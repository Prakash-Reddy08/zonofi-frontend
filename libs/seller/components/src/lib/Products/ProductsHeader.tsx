import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Text, View } from 'react-native';
const ProductsHeader = (props) => {
  const { records } = props;
  return (
    <View style={styles.header}>
      <Text style={styles.text}>Product View</Text>
      <View style={styles.records}>
        <Text
          style={{
            color: '#9295A5',
            fontSize: 14,
            fontFamily: 'Fira Sans',
          }}
        >
          Total Records . {records}
        </Text>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  header: {
    height: '10%',
    backgroundColor: '#232630',
    justifyContent: 'center',
    paddingLeft: 30,
  },
  text: {
    fontFamily: 'Fira Sans',
    fontSize: 22,
    color: '#FFFFFF',
  },
  records: {
    backgroundColor: '#2D2F39',
    height: '25%',
    width: '10%',
    borderRadius: 4,
    marginTop: 10,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
});

export default ProductsHeader;
