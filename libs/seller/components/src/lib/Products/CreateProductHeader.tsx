import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { GradiantButton, colors } from '../InvoiceFilter';
import { Divider } from 'react-native-paper';
import {emptyState} from './ProductDetailsDrawer'

const CreateProductHeader = (props) => {
  const { enable, createProduct, create,  setProductData, isValid, setFacetEdit} = props;
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.title}>
          {create ? 'Create Product' : 'Product Details'}
        </Text>
      </View>
      <View style={{ width: '26%' }}>
        <GradiantButton
          colors={enable ? ['#49CCA0', '#00AA70'] : ['#9295A5', '#9295A5']}
          text={'Save'}
          onPress={() => {
            createProduct()
            isValid && setProductData(emptyState)
            setFacetEdit(false)
          }}
        />
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  header: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '6.5%',
    // marginRight: '5%',
    marginTop: '4%',
    marginBottom: '3%',
  },
  title: {
    fontFamily: 'Fira Sans,Regular',
    fontSize: 22,
    color: '#FFFFFF',
  },
  divider: {
    height: 2,
    backgroundColor: '#9295A533',
    marginHorizontal: '3.5%',
  },
});

export default CreateProductHeader;
