import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Text, View } from 'react-native';
const ProductDetailsItem = (props) => {
  const { heading, content } = props;
  return (
    <View style={styles.header}>
      <View style={styles.heading}>
        <Text style={styles.text}>{heading}</Text>
      </View>
      <View style={styles.content}>{content}</View>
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
  heading: {
    backgroundColor: '#96CFF61A',
    borderRadius: 4,
    marginLeft: '6.5%',
    marginRight: '5%',
    paddingLeft: '2%',
    paddingVertical: '1%',
    marginBottom: '3%',
  },
  content: {
    marginHorizontal: '5%',
    marginLeft: '6.5%',
    marginRight: '5%',
  },
});

export default ProductDetailsItem;
