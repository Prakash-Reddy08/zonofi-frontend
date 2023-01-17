import React, { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import { Text, TouchableOpacity, View, Pressable, Image } from 'react-native';
import ProductDetailsItem from './ProductDetailsItem';
import ProductDetailsItemInfo from './ProductDetailsItemInfo';
import ProductFeaturesItem from './ProductFeaturesItem';
import Icon from 'react-native-easy-icon';
import ProductDetailsHeader from './ProductDetailsHeader';
import { Divider } from 'react-native-paper';
import {SVGS, PNGS} from '../Assets'
const ProductDetailsDrawer = (props) => {
  const { open, closeDrawer } = props;
  const [drawer, setDrawer] = useState(false)
  const [selected, setSelected] = useState('Details');
  const dummyData = [
    {
      heading: 'Description',
      content: (
        <Text style={styles.text}>
          Good knight Activ+ Refill is India’s most trusted liquid mosquito
          repellent refill, it can be used in all electronic mosquito repellent
          machines but works best when used with Good knight Activ+ Machine.
        </Text>
      ),
    },
    {
      heading: 'Identifiers',
      content: (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderWidth: 1,
            borderRadius: 6,
            borderColor: '#373943',
            paddingHorizontal: '3%',
            alignItems: 'center',
            paddingVertical: '3%',
          }}
        >
          <ProductDetailsItemInfo title={'SKU CODE'} value={'834AE36442'} />
          <ProductDetailsItemInfo title={'MDM CODE'} value={'S001-M001'} />
          <ProductDetailsItemInfo title={'HSN CODE'} value={'30049039'} />
          <View
            style={{
              height: 24,
              width: 24,
              borderRadius: 12,
              backgroundColor: '#9295A51A',
              justifyContent: 'center',
              alignItems: 'center',
              alignSelf: 'center',
            }}
          >
            <Icon
              type={'feather'}
              name={'edit-2'}
              size={12}
              color={'#9295A5'}
            />
          </View>
        </View>
      ),
    },
    {
      heading: 'Features',
      content: (
        <View>
          <ProductFeaturesItem domain={'Drug'} domainValue={'Glimepiride'} />
          <ProductFeaturesItem domain={'Molecule'} domainValue={'Metformin'} />
        </View>
      ),
    },
    {
      heading: 'Shipping & Sizing',
      content: (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            borderWidth: 1,
            borderRadius: 6,
            borderColor: '#373943',
            paddingHorizontal: '3%',
            paddingVertical: '3%',
          }}
        >
          <View
            style={{
              justifyContent: 'space-between',
            }}
          >
            <View style={{ marginBottom: 20 }}>
              <ProductDetailsItemInfo
                title={'PHYSICAL WEIGHT'}
                value={'72 g'}
              />
            </View>
            <ProductDetailsItemInfo title={'LENGTH'} value={'9 cm'} />
          </View>
          <View style={{ justifyContent: 'space-between' }}>
            <ProductDetailsItemInfo title={'BASE UOM'} value={'PCS'} />
            <ProductDetailsItemInfo title={'BREADTH'} value={'4.5 cm'} />
          </View>
          <View style={{ justifyContent: 'space-between' }}>
            <ProductDetailsItemInfo title={''} value={''} />
            <ProductDetailsItemInfo title={'HEIGHT'} value={'8.2 cm'} />
          </View>
          <View style={{ justifyContent: 'space-between' }}>
            <View
              style={{
                height: 24,
                width: 24,
                borderRadius: 12,
                backgroundColor: '#9295A51A',
                justifyContent: 'center',
                alignItems: 'center',
                alignSelf: 'center',
              }}
            >
              <Icon
                type={'feather'}
                name={'edit-2'}
                size={12}
                color={'#9295A5'}
              />
            </View>
            <View></View>
          </View>
        </View>
      ),
    },
    // {
    //   heading: 'Media',
    //   content: <View></View>,
    // },
  ];
  const toggleSwitch = (screen) => {
    switch (screen) {
      case 'Details':
        return (
          <View>
            {dummyData.map((item, key) => (
              <ProductDetailsItem
                key={key}
                heading={item.heading}
                content={item.content}
              />
            ))}
          </View>
        );
      case 'Listing':
        return <View></View>;
      case 'Inventory':
        return <View></View>;

      default:
        return (
          <View>
            {dummyData.map((item, key) => (
              <ProductDetailsItem
                key={key}
                heading={item.heading}
                content={item.content}
              />
            ))}
          </View>
        );
    }
  };
  return (
    <>

    <Drawer
      open={drawer}
      direction="right"
      className="bla bla bla"
      style={{ width: '35%', backgroundColor: '#21222B' }}
      // overlayOpacity={0}
    > 
      <View style={styles.container}>
        <Pressable style={styles.closeDrawer} onPress={() => setDrawer(!Drawer)}>
          <Image source={{uri: SVGS.NextArrow}} style={styles.arrowIcon} />
        </Pressable>
        <View style={{flex: 2}}>
          <ProductDetailsHeader closeDrawer={setDrawer} />
          <Divider style={styles.divider} />
          <View
            style={{
              marginLeft: '6.5%',
              marginRight: '5%',
              marginBottom: '3%',
              marginTop: '1.5%',
            }}
          >
            <Text style={styles.regular}>Goodknight Active +Coil (Low Smoke )</Text>
          </View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginLeft: '7%',
              marginRight: '6%',
            }}
          >
            <TouchableOpacity
              onPress={() => {
                setSelected('Details');
              }}
            >
              <Text
                style={selected === 'Details' ? styles.highlight : styles.medium}
              >
                Details
              </Text>
              {selected === 'Details' && (
                <View style={[styles.underline, { width: 43 }]}></View>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setSelected('Listing');
              }}
            >
              <Text
                style={selected === 'Listing' ? styles.highlight : styles.medium}
              >
                Listing
              </Text>
              {selected === 'Listing' && (
                <View style={[styles.underline, { width: 45 }]}></View>
              )}
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                setSelected('Inventory');
              }}
            >
              <Text
                style={selected === 'Inventory' ? styles.highlight : styles.medium}
              >
                Inventory
              </Text>
              {selected === 'Inventory' && (
                <View style={[styles.underline, { width: 60 }]}></View>
              )}
            </TouchableOpacity>
          </View>
          <div style={{
              overflowY: 'scroll', 
              overflowX: 'hidden',
              height: '88vh',
            }}
          >
            <View style={{paddingBottom: 265,  height: 'auto' }}>
              {toggleSwitch(selected)}
            </View>
          </div>
        </View>
      </View>
    </Drawer>
    {!drawer && (
      <Pressable style={styles.openDrawer} onPress={() => setDrawer(true)}>
        <Image source={{uri: PNGS.PreviousArrow}} style={styles.arrowIcon} />
      </Pressable>
    )}
    </>
  );
};

const styles = EStyleSheet.create({
  container: {
    diplay: 'flex',
    flexDirection: 'row',
    minHeight: '100vh',
  },
  header: {
    height: '10%',
    backgroundColor: '#232630',
    justifyContent: 'center',
    paddingLeft: 30,
  },
  text: {
    fontFamily: 'Fira Sans,Regular',
    fontSize: 13,
    color: '#9295A5',
    lineHeight: 18,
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
  divider: {
    height: 2,
    backgroundColor: '#9295A533',
    marginHorizontal: '3.5%',
  },
  regular: {
    fontSize: 20,
    fontFamily: 'Fira Sans,Regular',
    color: '#FFFFFF',
  },
  medium: {
    fontsize: 12,
    fontFamily: 'Fira Sans,Medium',
    color: '#FFFFFF',
  },
  highlight: {
    fontsize: 12,
    fontFamily: 'Fira Sans,Medium',
    color: '#64E6BA',
  },
  underline: {
    height: 2,
    backgroundColor: '#64E6BA',
    marginTop: '1%',
    borderRadius: 6,
  },
  openDrawer: {
    alignSelf: 'flex-end',
    position: 'absolute',
    top: '36vh',
    left: '92.1vw',
  },
  closeDrawer: {
    alignSelf: 'center',
    flex: 1,
    maxWidth: 60,
    marginLeft: -30,
  },
  arrowIcon: {
    height: 60, 
    width: 60, 
    borderRadius: 29,
  },
});

export default ProductDetailsDrawer;
