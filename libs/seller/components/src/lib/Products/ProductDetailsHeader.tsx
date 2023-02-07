import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
const ProductDetailsHeader = (props) => {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.title}>Product Details</Text>
      </View>
      <View style={styles.rightAlign}>
        {/* <Icon type={'feather'} name={'share-2'} color={'#9295A5'} size={20} />
        <Icon type={'feather'} name={'download'} color={'#9295A5'} size={20} /> */}
        <Icon
          type={'antdesign'}
          name={'close'}
          color={'#9295A5'}
          size={20}
          onPress={() => {
            props.closeDrawer();
            props.setFacetEdit(false);
            props.setSelectedFacetName({ name: '', id: 0 })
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
    marginRight: '5%',
    marginTop: '4%',
    marginBottom: '3%',
  },
  title: {
    fontFamily: 'Fira Sans,Regular',
    fontSize: 22,
    color: '#FFFFFF',
  },
  rightAlign: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    // width: '20%',
  },
  divider: {
    height: 2,
    backgroundColor: '#9295A533',
    marginHorizontal: '3.5%',
  },
});

export default ProductDetailsHeader;
