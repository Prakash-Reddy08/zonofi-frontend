import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Text, View } from 'react-native';
const ProductDetailsItem = (props) => {
  const { heading, content } = props;
  return (
    <View style={styles.header}>
      <View
        style={{
          backgroundColor: '#96CFF61A',
          borderRadius: 4,
          marginLeft: '6.5%',
          marginRight: '5%',
          paddingLeft: '2%',
          paddingVertical: '1%',
          marginBottom: '3%',
        }}
      >
        <Text style={styles.text}>{heading}</Text>
      </View>
      <View
        style={{
          marginHorizontal: '5%',
          marginLeft: '6.5%',
          marginRight: '5%',
        }}
      >
        {content}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  header: {
    justifyContent: 'center',
    marginTop: '3%',
  },
  text: {
    fontFamily: 'Fira Sans',
    fontSize: 12,
    color: '#A1A3B3',
  },
  records: {
    backgroundColor: '#2D2F39',
    maxHeight: '50%',
    maxWidth: '13%',
    borderRadius: 4,
    marginTop: 10,
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
});

export default ProductDetailsItem;
