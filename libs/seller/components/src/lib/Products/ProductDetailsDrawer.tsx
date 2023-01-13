import React, { useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import ProductDetailsItem from './ProductDetailsItem';
import ProductDetailsItemInfo from './ProductDetailsItemInfo';
import ProductFeaturesItem from './ProductFeaturesItem';
import Icon from 'react-native-easy-icon';
import ProductDetailsHeader from './ProductDetailsHeader';
import { Divider } from 'react-native-paper';
import ProductDetailsInputItem from './ProductDetailsInputItem';

const ProductDetailsDrawer = (props) => {
  const { open, closeDrawer, data, enableIcon } = props;
  const [selected, setSelected] = useState('Details');
  const [productData, setProductData] = useState({
    title: '',
    shortTitle: '',
    description: '',
    sku: '',
    upc: '',
    hsn: '',
    price: 0,
    msrp: 0,
    sortOrder: 0,
    minOrderQty: 0,
    maxOrderQty: 0,
    qtyMultiplier: 0,
    warranty: 0,
    condition: '',
    baseUom: '',
    packSize: 0,
    grossWeight: '',
    netWeight: '',
    volume: 0,
  });
  const dummyData = [
    {
      heading: 'Product Information',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Enter Title'}
              initialValue={productData.title}
              onChangeText={(text) =>
                setProductData({ ...productData, title: text })
              }
            />
            <ProductDetailsInputItem
              label={'Enter Short Title'}
              initialValue={productData.shortTitle}
              onChangeText={(text) =>
                setProductData({ ...productData, shortTitle: text })
              }
            />
          </View>
          {/* <ProductDetailsInputItem
            label={'Enter Description'}
            initialValue={productData.description}
            onChangeText={(text) =>
              setProductData({ ...productData, description: text })
            }
            description={true}
            multiline={true}
          /> */}
        </View>
      ),
    },
    {
      heading: 'Identifiers',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Enter SKU'}
              initialValue={productData.sku}
              onChangeText={(text) =>
                setProductData({ ...productData, sku: text })
              }
            />
            <ProductDetailsInputItem
              label={'Enter UPC'}
              initialValue={productData.upc}
              onChangeText={(text) =>
                setProductData({ ...productData, upc: text })
              }
            />
          </View>
          <ProductDetailsInputItem
            label={'Enter HSN Code'}
            initialValue={productData.hsn}
            onChangeText={(text) =>
              setProductData({ ...productData, hsn: text })
            }
          />
        </View>
      ),
    },
    {
      heading: 'Pricing',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Enter Price'}
              initialValue={productData.price}
              onChangeText={(text) =>
                setProductData({ ...productData, price: text })
              }
            />
            <ProductDetailsInputItem
              label={'Enter MSRP'}
              initialValue={productData.msrp}
              onChangeText={(text) =>
                setProductData({ ...productData, msrp: text })
              }
            />
          </View>
          {/* <ProductDetailsInputItem
            label={'Enter HSN Code'}
            initialValue={hsn}
            onChangeText={(text) => setHsn(text)}
          /> */}
        </View>
      ),
    },
    // {
    //   heading: 'Shipping & Sizing',
    //   content: (
    //     <View style={styles.shipping}>
    //       <View style={styles.justify}>
    //         <View style={{ marginBottom: 20 }}>
    //           <ProductDetailsItemInfo
    //             title={'PHYSICAL WEIGHT'}
    //             value={'72 g'}
    //           />
    //         </View>
    //         <ProductDetailsItemInfo title={'LENGTH'} value={'9 cm'} />
    //       </View>
    //       <View style={styles.justify}>
    //         <ProductDetailsItemInfo
    //           title={'BASE UOM'}
    //           value={data[0]?.productVariantAttribute?.baseUom ?? '-'}
    //         />
    //         <ProductDetailsItemInfo title={'BREADTH'} value={'4.5 cm'} />
    //       </View>
    //       <View style={styles.justify}>
    //         <ProductDetailsItemInfo title={''} value={''} />
    //         <ProductDetailsItemInfo title={'HEIGHT'} value={'8.2 cm'} />
    //       </View>
    //       <View style={styles.justify}>
    //         {enableIcon && (
    //           <View style={styles.edit}>
    //             <Icon
    //               type={'feather'}
    //               name={'edit-2'}
    //               size={12}
    //               color={'#9295A5'}
    //             />
    //           </View>
    //         )}
    //         <View></View>
    //       </View>
    //     </View>
    //   ),
    // },
  ];

  const listingData = [
    {
      heading: 'Product Attributes',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Sort Order'}
              initialValue={productData.sortOrder}
              onChangeText={(text) =>
                setProductData({ ...productData, sortOrder: text })
              }
            />
            <ProductDetailsInputItem
              label={'Min Order Qty'}
              initialValue={productData.minOrderQty}
              onChangeText={(text) =>
                setProductData({ ...productData, minOrderQty: text })
              }
            />
          </View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Max Order Qty'}
              initialValue={productData.maxOrderQty}
              onChangeText={(text) =>
                setProductData({ ...productData, maxOrderQty: text })
              }
            />
            <ProductDetailsInputItem
              label={'Qty Multiplier'}
              initialValue={productData.qtyMultiplier}
              onChangeText={(text) =>
                setProductData({ ...productData, qtyMultiplier: text })
              }
            />
          </View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Warranty Information'}
              initialValue={productData.warranty}
              onChangeText={(text) =>
                setProductData({ ...productData, warranty: text })
              }
            />
            <ProductDetailsInputItem
              label={'Condition'}
              initialValue={productData.msrp}
              onChangeText={(text) =>
                setProductData({ ...productData, condition: text })
              }
            />
          </View>
        </View>
      ),
    },
    {
      heading: 'Base Unit And Pack Size',
      content: (
        <View style={styles.rowStyle}>
          <ProductDetailsInputItem
            label={'Base UOM'}
            initialValue={productData.baseUom}
            onChangeText={(text) =>
              setProductData({ ...productData, baseUom: text })
            }
          />
          <ProductDetailsInputItem
            label={'Pack Size'}
            initialValue={productData.packSize}
            onChangeText={(text) =>
              setProductData({ ...productData, packSize: text })
            }
          />
        </View>
      ),
    },
    {
      heading: 'Shipping & Sizing',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Gross Weight'}
              initialValue={productData.grossWeight}
              onChangeText={(text) =>
                setProductData({ ...productData, grossWeight: text })
              }
            />
            <ProductDetailsInputItem
              label={'Net Weight'}
              initialValue={productData.netWeight}
              onChangeText={(text) =>
                setProductData({ ...productData, netWeight: text })
              }
            />
          </View>
          <ProductDetailsInputItem
            label={'Volume'}
            initialValue={productData.volume}
            onChangeText={(text) =>
              setProductData({ ...productData, volume: text })
            }
          />
        </View>
      ),
    },
    // {
    //   heading: 'Assets',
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
      case 'Listing & Inventory':
        return (
          <View>
            {listingData.map((item, key) => (
              <ProductDetailsItem
                key={key}
                heading={item.heading}
                content={item.content}
              />
            ))}
          </View>
        );
      case 'Facets':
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
    <Drawer
      open={open}
      onClose={closeDrawer}
      direction="right"
      className="bla bla bla"
      style={styles.drawer}
      overlayOpacity={0.2}
    >
      <ProductDetailsHeader closeDrawer={closeDrawer} />
      <Divider style={styles.divider} />
      <View style={styles.productName}>
        <Text style={styles.regular}>{data[0]?.name}</Text>
      </View>
      {enableIcon ? (
        <View style={styles.tabView}>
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
              setSelected('Listing & Inventory');
            }}
          >
            <Text
              style={
                selected === 'Listing & Inventory'
                  ? styles.highlight
                  : styles.medium
              }
            >
              Listing & Inventory
            </Text>
            {selected === 'Listing & Inventory' && (
              <View style={[styles.underline, { width: 120 }]}></View>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setSelected('Facets');
            }}
          >
            <Text
              style={selected === 'Facets' ? styles.highlight : styles.medium}
            >
              Facets
            </Text>
            {selected === 'Facets' && (
              <View style={[styles.underline, { width: 40 }]}></View>
            )}
          </TouchableOpacity>
        </View>
      ) : (
        <View
          style={{
            flexDirection: 'row',
            marginLeft: '7%',
            width: '46%',
            justifyContent: 'space-between',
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
              setSelected('Facets');
            }}
          >
            <Text
              style={selected === 'Facets' ? styles.highlight : styles.medium}
            >
              Facets
            </Text>
            {selected === 'Facets' && (
              <View style={[styles.underline, { width: 40 }]}></View>
            )}
          </TouchableOpacity>
        </View>
      )}
      {toggleSwitch(selected)}
    </Drawer>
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
  identifiers: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 6,
    borderColor: '#373943',
    paddingHorizontal: '3%',
    alignItems: 'center',
    paddingVertical: '3%',
  },
  edit: {
    height: 24,
    width: 24,
    borderRadius: 12,
    backgroundColor: '#9295A51A',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  justify: { justifyContent: 'space-between' },
  shipping: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderRadius: 6,
    borderColor: '#373943',
    paddingHorizontal: '3%',
    paddingVertical: '3%',
  },
  drawer: {
    width: '35%',
    backgroundColor: '#21222B',
  },
  productName: {
    marginLeft: '6.5%',
    marginRight: '5%',
    marginBottom: '3%',
    marginTop: '1.5%',
  },
  tabView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginLeft: '7%',
    marginRight: '6%',
  },
  rowStyle: { flexDirection: 'row', justifyContent: 'space-between' },
});

export default ProductDetailsDrawer;
