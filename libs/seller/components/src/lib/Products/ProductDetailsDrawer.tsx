import React, { useEffect, useState } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import { ScrollView, Text, TouchableOpacity, View, Pressable, Image } from 'react-native';
import ProductDetailsItem from './ProductDetailsItem';
import ProductDetailsItemInfo from './ProductDetailsItemInfo';
import ProductFeaturesItem from './ProductFeaturesItem';
import Icon from 'react-native-easy-icon';
import ProductDetailsHeader from './ProductDetailsHeader';
import { Divider, TextInput } from 'react-native-paper';
import ProductDetailsInputItem from './ProductDetailsInputItem';
import { colors } from '../floating-label-colors';
import SelectDropDown from '../drop-down';
import CreateProductHeader from './CreateProductHeader';
import { connect } from 'react-redux';
import { productsOperations } from '@zonofi/seller-store';
import {SVGS, PNGS} from '../Assets'

// import { getProductDetails } from '@zonofi/seller-store';

// interface productInput{
//   singleInput: JSX.Element;
//   multiInput: JSX.Element;
// }
interface ProductDetailsInputData {
  title: string;
  shortTitle: string;
  description: string;
  sku: string;
  upc: string;
  hsn: string;
  price: number;
  msrp?: number;
  sortOrder: number;
  minOrderQty: number;
  maxOrderQty: number;
  qtyMultiplier: number;
  warranty: string;
  condition: string;
  baseUom: string;
  packSize: number;
  grossWeight: string;
  netWeight: string;
  volume: number;
}

interface facetDataObj {
  id: string,
  name: string,
  values: string[],
  limit: number,
}

const ProductDetailsDrawer = (props) => {
  const [drawer, setDrawer] = useState(false)
  const {
    open,
    closeDrawer,
    data,
    enableIcon,
    postProductDetails,
    workspaceId,
    editableView,
  } = props;
  const [selected, setSelected] = useState('Details');
  const [focus, setFocus] = useState(false);
  // const [input, setInput] = useState<productInput[]>([]);
  const [selectedFacetName, setSelectedFacetName] = useState('');
  const [selectedFacetValues, setSelectedFacetValues] = useState([]);
  const [selectedFacetData, setSelectedFacetData] = useState<facetDataObj[]>([]);
  const [resetValues, setResetValues] = useState(false)
  // const input = [];
  
  const setFacetValues = value => {
    const  facetValue = FACET_VALUES.filter(val => val.id === value)[0].mainText
    const isIncludes = selectedFacetValues.some(val => val === facetValue)
    if (isIncludes) {
      const newFacetValues = selectedFacetValues.filter(val => val !== facetValue)
      setSelectedFacetValues(newFacetValues)
    }
      setSelectedFacetValues([...selectedFacetValues, facetValue])
  }
  const setFacetName = value => {
    const facetName = FACET_LIST.filter(val => val.id === value)[0].mainText
    setSelectedFacetName(facetName)
  }

  const setFacetData = () => {
    setResetValues(true)
    if (selectedFacetName === '' || selectedFacetValues.length === 0) {
      return;
    }
    const isIncludedName = selectedFacetData.some(obj => obj?.name === selectedFacetName)
    if (isIncludedName) {
      const newSelectedFacetData = selectedFacetData.map(obj => {
        if (obj.name === selectedFacetName) {
          const values = [...selectedFacetValues, ...obj.values].filter((each, index, array) => array?.indexOf(each) === index)
          return {...obj, values }
        }
          return obj
      })
      setSelectedFacetData(newSelectedFacetData)
    } else {
      const newFacetObj: facetDataObj = {
        id: (selectedFacetData.length + 1).toString(),
        name: selectedFacetName,
        values: selectedFacetValues,
        limit: 2,
      }
      setSelectedFacetData([...selectedFacetData, newFacetObj])
    }
    setSelectedFacetValues([])
    setSelectedFacetName('')
  }

  const inputColor = focus
    ? colors.linkColor.color
    : colors.containerColor.color;
  const [productData, setProductData] = useState<ProductDetailsInputData>();
  useEffect(() => {
    if (
      data &&
      data[0] &&
      data[0]?.productVariants &&
      data[0]?.productVariants[0]
    ) {
      setProductData({
        title: data[0]?.productVariants[0]?.name ?? '-',
        shortTitle: data[0]?.productVariants[0]?.shortName ?? '-',
        description: data[0]?.productVariants[0]?.shortDescription ?? '-',
        sku: data[0]?.productVariants[0]?.sku ?? '-',
        upc: data[0]?.productVariants[0]?.ean ?? '-',
        hsn: data[0]?.productVariants[0]?.hsnCode ?? '-',
        price: data[0]?.productVariants[0]?.price ?? '-',
        // msrp: 0,
        sortOrder: data[0]?.productVariants[0]?.sortOrder ?? '-',
        minOrderQty: data[0]?.productVariants[0]?.minOrderQty ?? '-',
        maxOrderQty: data[0]?.productVariants[0]?.maxOrderQty ?? '-',
        qtyMultiplier: data[0]?.productVariants[0]?.qtyMultiplier ?? '-',
        warranty: data[0]?.productVariants[0]?.warrentyInformation ?? '-',
        condition: data[0]?.productVariants[0]?.condition ?? '-',
        baseUom: data[0]?.productVariants[0]?.baseUom ?? '-',
        packSize: data[0]?.productVariants[0]?.packSize ?? '-',
        grossWeight: data[0]?.productVariants[0]?.grossWeight ?? '-',
        netWeight: data[0]?.productVariants[0]?.netWeight ?? '-',
        volume: data[0]?.productVariants[0]?.volume ?? '-',
      });
    }
  }, [data]);
  const getData = async (id: number) => {
    let obj = {
      workspaceId: workspaceId,
      payload: {
        parentSku: productData?.sku,
        name: productData?.title,
        productVariants: [
          {
            name: productData?.title,
            sku: productData?.sku,
            sortOrder: productData?.sortOrder,
            shortName: productData?.shortTitle,
            shortDescription: productData?.description,
            listPrice: productData?.price,
            // taxCategoryId: productData?.,
            // erpId: productData?.,
            // vairantCode: '00037',
            // saleUOM: 'PCS',
            ean: productData?.upc,
            hsnCode: productData?.hsn,
            baseUom: productData?.baseUom,
            packSize: productData?.packSize,
            minOrderQty: productData?.minOrderQty,
            maxOrderQty: productData?.maxOrderQty,
            qtyMultiplier: productData?.qtyMultiplier,
            grossWeight: productData?.grossWeight,
            netWeight: productData?.netWeight,
            volume: productData?.volume,
            warrentyInformation: productData?.warranty,
            condition: productData?.condition,
            facets: [
              {
                name: 'Brand 15',
                facetCode: 'Brand 15',
                facetValues: [
                  {
                    facetValue: 'Nike 13',
                    facetValueCode: 'Nike 13',
                  },
                ],
              },
            ],
          },
        ],
        facets: [],
        customFields: {},
        productAttributes: [
          {
            baseUom: '01',
            packSize: 10,
          },
        ],
      },
    };
    const res = await postProductDetails(obj);
  };
  const TAX_LIST = [
    { mainText: 'GST 18%', id: '1' },
    { mainText: 'Standard Tax', id: '2' },
    { mainText: 'GST 10%', id: '3' },
    { mainText: 'GST 7%', id: '4' },
    { mainText: 'GST 18%', id: '5' },
    { mainText: 'Standard Tax', id: '6' },
    { mainText: 'GST 10%', id: '7' },
    { mainText: 'GST 7%', id: '8' },
  ];

  const FACET_LIST = [
    { mainText: 'Brand', id: '1' },
    { mainText: 'Color', id: '2' },
    { mainText: 'Drug', id: '3' },
    { mainText: 'Molecule', id: '4' },
    { mainText: 'GST 18%', id: '5' },
    { mainText: 'Fixed Value 3', id: '6' },
    { mainText: 'Fixed Value 4', id: '7' },
  ];

  const FACET_VALUES = [
    { mainText: 'Value 1', id: '1' },
    { mainText: 'Value 2', id: '2' },
    { mainText: 'Drug', id: '3' },
    { mainText: 'Molecule', id: '4' },
    { mainText: 'GST 18%', id: '5' },
    { mainText: 'Fixed Value 3', id: '6' },
    { mainText: 'Fixed Value 4', id: '7' },
  ];
  // const addProduct = () => {
  //   return (
  //     <>
  //       {input.push(
  //         <View style={styles.rowStyle}>
  //           <View style={{ marginTop: '1%', width: '46%' }}>
  //             <SelectDropDown
  //               title={'Name'}
  //               optionList={FACET_LIST}
  //               multiSelect={false}
  //             />
  //           </View>
  //           <View style={{ marginTop: '1%', width: '46%' }}>
  //             <SelectDropDown
  //               title={'Value'}
  //               optionList={FACET_VALUES}
  //               multiSelect={true}
  //             />
  //           </View>
  //           {/* <Icon
  //           type={'antdesign'}
  //           name={'pluscircle'}
  //           color={'#2D2F39'}
  //           size={24}
  //           style={{ marginTop: '1%' }}
  //           // style={{ borderColor: '#2D2F39', borderWidth: 1 }}
  //           onPress={addProduct}
  //         /> */}
  //         </View>
  //       )}
  //     </>
  //   );
  //   // return input;
  // };

  // console.log(input.length, 'length of input');
  const viewData = [
    {
      heading: 'Description',
      content: (
        <Text style={styles.text}>
          {data[0]?.productVariants[0]?.shortDescription ?? '-'}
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
          <ProductDetailsItemInfo
            title={'SKU CODE'}
            value={data[0]?.productVariants[0]?.sku ?? '-'}
          />
          <ProductDetailsItemInfo
            title={'UPC'}
            value={data[0]?.productVariants[0]?.ean ?? '-'}
          />
          <ProductDetailsItemInfo
            title={'HSN CODE'}
            value={data[0]?.productVariants[0]?.hsnCode ?? '-'}
          />
          {/* <View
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
          </View> */}
        </View>
      ),
    },
    {
      heading: 'Pricing',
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
          <ProductDetailsItemInfo
            title={'PRICE'}
            value={data[0]?.productVariants[0]?.price ?? '-'}
          />
          <ProductDetailsItemInfo
            title={'MSRP'}
            value={data[0]?.productVariants[0]?.ean ?? '-'}
          />
          <ProductDetailsItemInfo
            title={'Tax Code'}
            value={data[0]?.productVariants[0]?.taxCategory?.name ?? '-'}
          />
          {/* <View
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
          </View> */}
        </View>
      ),
    },
    {
      heading: 'Features',
      content: (
        <View>
          {data[0]?.productVariants[0]?.facets?.length > 0 ? (
            data[0]?.productVariants[0]?.facets?.map((item) => {
              return (
                <ProductFeaturesItem
                  domain={item?.name}
                  domainValue={item?.values.map((x) => x.name).join(', ')}
                />
              );
            })
          ) : (
            <ProductFeaturesItem domain={'-'} domainValue={'-'} />
          )}
        </View>
      ),
    },
    // {
    //   heading: 'Shipping & Sizing',
    //   content: (
    //     <View
    //       style={{
    //         flexDirection: 'row',
    //         justifyContent: 'space-between',
    //         borderWidth: 1,
    //         borderRadius: 6,
    //         borderColor: '#373943',
    //         paddingHorizontal: '3%',
    //         paddingVertical: '3%',
    //       }}
    //     >
    //       <View
    //         style={{
    //           justifyContent: 'space-between',
    //         }}
    //       >
    //         <View style={{ marginBottom: 20 }}>
    //           <ProductDetailsItemInfo
    //             title={'PHYSICAL WEIGHT'}
    //             value={'72 g'}
    //           />
    //         </View>
    //         <ProductDetailsItemInfo title={'LENGTH'} value={'9 cm'} />
    //       </View>
    //       <View style={{ justifyContent: 'space-between' }}>
    //         <ProductDetailsItemInfo
    //           title={'BASE UOM'}
    //           value={data[0]?.productVariants[0]?.baseUom ?? '-'}
    //         />
    //         <ProductDetailsItemInfo title={'BREADTH'} value={'4.5 cm'} />
    //       </View>
    //       <View style={{ justifyContent: 'space-between' }}>
    //         <ProductDetailsItemInfo title={''} value={''} />
    //         <ProductDetailsItemInfo title={'HEIGHT'} value={'8.2 cm'} />
    //       </View>
    //       <View style={{ justifyContent: 'space-between' }}>
    //         {/* <View
    //           style={{
    //             height: 24,
    //             width: 24,
    //             borderRadius: 12,
    //             backgroundColor: '#9295A51A',
    //             justifyContent: 'center',
    //             alignItems: 'center',
    //             alignSelf: 'center',
    //           }}
    //         >
    //           <Icon
    //             type={'feather'}
    //             name={'edit-2'}
    //             size={12}
    //             color={'#9295A5'}
    //           />
    //         </View> */}
    //         <View></View>
    //       </View>
    //     </View>
    //   ),
    // },
    // {
    //   heading: 'Media',
    //   content: <View></View>,
    // },
  ];

  const viewListing = [
    {
      heading: 'Product Attributes',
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
                title={'Sort Order'}
                value={data[0]?.productVariants[0]?.sortOrder ?? '-'}
              />
            </View>
            <ProductDetailsItemInfo
              title={'Min Order Qty'}
              value={data[0]?.productVariants[0]?.minOrderQty ?? '-'}
            />
          </View>
          <View style={{ justifyContent: 'space-between' }}>
            <ProductDetailsItemInfo
              title={'Max Order Qty'}
              value={data[0]?.productVariants[0]?.maxOrderQty ?? '-'}
            />
            <ProductDetailsItemInfo
              title={'Qty Multiplier'}
              value={data[0]?.productVariants[0]?.qtyMultiplier ?? '-'}
            />
          </View>
          <View style={{ justifyContent: 'space-between' }}>
            <ProductDetailsItemInfo
              title={'Warranty'}
              value={data[0]?.productVariants[0]?.warrentyInformation ?? '-'}
            />
            <ProductDetailsItemInfo
              title={'Condition'}
              value={data[0]?.productVariants[0]?.condition ?? '-'}
            />
          </View>
          {/* <View style={{ justifyContent: 'space-between' }}> */}
          {/* <View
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
            </View> */}
          {/* <View></View> */}
          {/* </View> */}
        </View>
      ),
    },
    {
      heading: 'Base Unit And Pack Size',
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
            paddingRight: '10%',
          }}
        >
          <ProductDetailsItemInfo
            title={'Base UOM'}
            value={data[0]?.productVariants[0]?.baseUom ?? '-'}
          />
          <ProductDetailsItemInfo
            title={'Pack Size'}
            value={data[0]?.productVariants[0]?.packSize ?? '-'}
          />
          <ProductDetailsItemInfo title={''} value={''} />
          {/* <View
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
          </View> */}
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
            alignItems: 'center',
            paddingVertical: '3%',
          }}
        >
          <ProductDetailsItemInfo
            title={'Gross Weight'}
            value={data[0]?.productVariants[0]?.grossWeight ?? '-'}
          />
          <ProductDetailsItemInfo
            title={'Net Weight'}
            value={data[0]?.productVariants[0]?.netWeight ?? '-'}
          />
          <ProductDetailsItemInfo
            title={'Volume'}
            value={data[0]?.productVariants[0]?.volume ?? '-'}
          />
          {/* <View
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
          </View> */}
        </View>
      ),
    },
  ];
  const dummyData = [
    {
      heading: 'Product Information',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Title'}
              initialValue={productData?.title ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, title: text })
              }
              disabled={!enableIcon}
            />
            <ProductDetailsInputItem
              label={'Short Title'}
              initialValue={productData?.shortTitle ?? '-'}
              // initialValue={data[0]?.name}
              onChangeText={(text) =>
                setProductData({ ...productData, shortTitle: text })
              }
              disabled={!enableIcon}
            />
          </View>
          <View style={styles.MainContainer}>
            <TextInput
              style={[
                styles.TextInputStyleClass,
                {
                  borderColor: inputColor,
                },
              ]}
              onFocus={() => setFocus(true)}
              underlineColorAndroid="transparent"
              label={<Text style={styles.labelStyle}>Enter Description</Text>}
              selectionColor={colors.zonoWhite.color}
              numberOfLines={10}
              multiline={true}
              value={productData?.description ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, description: text })
              }
              underlineColor="transparent"
              theme={{
                colors: {
                  primary: 'transparent',
                  text: '#FFFFFF',
                  accent: 'transparent',
                  background: 'transparent',
                  placeholder: 'rgba(255, 255, 255, 0.5)',
                },

                fonts: {
                  regular: styles.inputFontStyle,
                },
              }}
              disabled={!enableIcon}
            />
          </View>
        </View>
      ),
    },
    {
      heading: 'Identifiers',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'SKU'}
              initialValue={productData?.sku ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, sku: text })
              }
              disabled={!enableIcon}
            />
            <ProductDetailsInputItem
              label={'UPC'}
              initialValue={productData?.upc ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, upc: text })
              }
              disabled={!enableIcon}
            />
          </View>
          <ProductDetailsInputItem
            label={'HSN Code'}
            initialValue={productData?.hsn ?? '-'}
            onChangeText={(text) =>
              setProductData({ ...productData, hsn: text })
            }
            disabled={!enableIcon}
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
              label={'Price'}
              initialValue={productData?.price ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, price: text })
              }
              disabled={!enableIcon}
            />
            <ProductDetailsInputItem
              label={'MSRP'}
              initialValue={productData?.msrp ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, msrp: text })
              }
              disabled={!enableIcon}
            />
          </View>
          <View style={{ marginTop: '1%', width: '48%' }}>
            <SelectDropDown
              title={'TAX Code'}
              optionList={TAX_LIST}
              multiSelect={false}
            />
          </View>
        </View>
      ),
    },
  ];

  const listingData = [
    {
      heading: 'Product Attributes',
      content: (
        <View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Sort Order'}
              initialValue={productData?.sortOrder ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, sortOrder: text })
              }
              disabled={!enableIcon}
            />
            <ProductDetailsInputItem
              label={'Min Order Qty'}
              initialValue={productData?.minOrderQty ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, minOrderQty: text })
              }
              disabled={!enableIcon}
            />
          </View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Max Order Qty'}
              initialValue={productData?.maxOrderQty ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, maxOrderQty: text })
              }
              disabled={!enableIcon}
            />
            <ProductDetailsInputItem
              label={'Qty Multiplier'}
              initialValue={productData?.qtyMultiplier ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, qtyMultiplier: text })
              }
              disabled={!enableIcon}
            />
          </View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Warranty Information'}
              initialValue={productData?.warranty ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, warranty: text })
              }
              disabled={!enableIcon}
            />
            <ProductDetailsInputItem
              label={'Condition'}
              initialValue={productData?.msrp ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, condition: text })
              }
              disabled={!enableIcon}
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
            initialValue={productData?.baseUom}
            onChangeText={(text) =>
              setProductData({ ...productData, baseUom: text })
            }
            disabled={!enableIcon}
          />
          <ProductDetailsInputItem
            label={'Pack Size'}
            initialValue={productData?.packSize}
            onChangeText={(text) =>
              setProductData({ ...productData, packSize: text })
            }
            disabled={!enableIcon}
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
              initialValue={productData?.grossWeight}
              onChangeText={(text) =>
                setProductData({ ...productData, grossWeight: text })
              }
              disabled={!enableIcon}
            />
            <ProductDetailsInputItem
              label={'Net Weight'}
              initialValue={productData?.netWeight}
              onChangeText={(text) =>
                setProductData({ ...productData, netWeight: text })
              }
              disabled={!enableIcon}
            />
          </View>
          <ProductDetailsInputItem
            label={'Volume'}
            initialValue={productData?.volume}
            onChangeText={(text) =>
              setProductData({ ...productData, volume: text })
            }
            disabled={!enableIcon}
          />
        </View>
      ),
    },
    // {
    //   heading: 'Assets',
    //   content: <View></View>,
    // },
  ];

  const FacetData = [
    {
      heading: 'Add Facets',
      content: (
        <View>
          {selectedFacetData?.map(obj => {
            const toggleValues = id => {
              const limit = selectedFacetData.filter(item => item.id === id && item)[0].limit
              if (limit === 2){
                const newFacetData = selectedFacetData.map(item => {
                  if (item.id === id) {
                    return {...item, limit: obj?.values?.length} 
                  }
                    return item
                })
                setSelectedFacetData(newFacetData)
              } else {
                const newFacetData = selectedFacetData.map(item => {
                  if (item.id === id) {
                    return {...item, limit: 2}
                  }
                    return item
                })
                setSelectedFacetData(newFacetData)
              }
            }
            const onDeleteFacetValue = (id, value)  => {
              let newFacetValues;
              let newFacetData = selectedFacetData.map(item => {
                  if (item.id === id) {
                    newFacetValues = item.values.filter(item => item !== value)
                    setSelectedFacetValues(newFacetValues)
                    return {...item, values: newFacetValues}
                  }
                    return item
              })
              if (newFacetValues?.length === 0) {
                newFacetData = selectedFacetData.filter(item => item.id !== id)
                setSelectedFacetData(newFacetData)
              }
                setSelectedFacetData(newFacetData)
            }

            return (
              <View style={styles.rowStyle2} >
                <View style={styles.borderStyle}>
                  <Text style={styles.text}>Name</Text>
                  <Text style={styles.text2}>{obj.name}</Text>
                </View>
                <View style={styles.borderStyle2}>
                  <Text style={styles.text}>Value</Text>
                  { (
                    <View style={{ 
                      display: 'flex', 
                      flexDirection: 'row',
                      maxWidth: 265,
                      flexWrap: 'wrap',
                      }}
                    >
                      {obj.values.slice(0, obj.limit).map(item => (
                        <View style={styles.facetValue}>
                          <Text style={styles.span1}>{'  '}{item}{'  '}</Text>
                          <Pressable style={styles.span2} onPress = {() => onDeleteFacetValue(obj.id, item)}>
                            <Text style={{color: "#ffffff"}}>✖</Text>
                          </Pressable>
                        </View>
                      ))}
                      {obj?.values?.length > 2 && (
                        <Pressable style={styles.toggleStyle} onPress={() => toggleValues(obj.id)}>
                          {obj.limit > 2 ? (
                            <Text style={{color: '#ffffff'}}>-</Text>
                          ) : (
                            <Text style={{color: '#ffffff'}}>+{obj.values.length - 2}</Text>
                          )}   
                        </Pressable>
                      )}
                    </View>
                  )}
                </View>
            </View>
            )
          })}
          <View style={styles.rowStyle}>
            {/* {input.map((item) => addProduct)} */}
            <View style={{ marginTop: '1%', width: '46%' }}>
              <SelectDropDown
                title={'Name'}
                optionList={FACET_LIST}
                multiSelect={false}
                resetValues={resetValues}
                onSelect={value => {
                  setResetValues(true)
                  setFacetName(value)
                  setResetValues(false)
                }}
              />
            </View>
            <View style={{ marginTop: '1%', width: '46%' }}>
              <SelectDropDown
                title={'Value'}
                optionList={FACET_VALUES}
                multiSelect={true}
                resetValues={resetValues}
                onSelect={value => setFacetValues(value)}
                // setSelectedValues={setSelectedValues}
              />
            </View>
            <Pressable onPress={() => setFacetData()}>
              <Icon
                type={'antdesign'}
                name={'pluscircle'}
                color={'#2D2F39'}
                size={24}
                style={{ marginTop: '1%'}}
                // style={{ borderColor: '#2D2F39', borderWidth: 1 }}
                // onPress={addProduct}
              />
            </Pressable>
          </View>
        </View>
      ),
    },
  ];
  const toggleSwitch = (screen) => {
    switch (screen) {
      case 'Details':
        return (
          <>
            {editableView ? (
              <View>
                {dummyData.map((item, key) => (
                  <ProductDetailsItem
                    key={key}
                    heading={item.heading}
                    content={item.content}
                  />
                ))}
              </View>
            ) : (
              <View>
                {viewData.map((item, key) => (
                  <ProductDetailsItem
                    key={key}
                    heading={item.heading}
                    content={item.content}
                  />
                ))}
              </View>
            )}
          </>
        );
      case 'Listing & Inventory':
        return (
          <>
            {editableView ? (
              <View>
                {listingData.map((item, key) => (
                  <ProductDetailsItem
                    key={key}
                    heading={item.heading}
                    content={item.content}
                  />
                ))}
              </View>
            ) : (
              <View>
                {viewListing.map((item, key) => (
                  <ProductDetailsItem
                    key={key}
                    heading={item.heading}
                    content={item.content}
                  />
                ))}
              </View>
            )}
          </>
        );
      case 'Facets':
        return (
          <View>
            {FacetData.map((item, key) => (
              <ProductDetailsItem
                key={key}
                heading={item.heading}
                content={item.content}
              />
            ))}
          </View>
        );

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
        style={styles.drawer}
        overlayOpacity={0.2}
      >
        <View style={styles.container}>
          <Pressable style={styles.closeDrawer} onPress={() => setDrawer(!Drawer)}>
            <Image source={{uri: SVGS.NextArrow}} style={styles.arrowIcon} />
          </Pressable>
          <View style={{flex: 2}}>
            
            {editableView ? (
              <CreateProductHeader enable={enableIcon} createProduct={getData} />
            ) : (
              <ProductDetailsHeader closeDrawer={closeDrawer} />
            )}
            <Divider style={styles.divider} />
            {!enableIcon ? (
              <View style={styles.productName}>
                <Text style={styles.regular}>
                  {data[0]?.productVariants[0]?.name ?? '-'}
                </Text>
              </View>
            ) : (
              <View style={styles.productName}>
                <Text style={styles.regular}>
                  {/* {data[0]?.productVariants[0]?.name ?? '-'} */}
                </Text>
              </View>
            )}
            {/* {enableIcon ? ( */}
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
            {/* ) : (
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
            )} */}
            <div style={{
                overflowY: 'scroll', 
                overflowX: 'hidden',
                height: '88vh'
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
  rowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowStyle2: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 20,
  },
  MainContainer: {
    // flex: 1,
    justifyContent: 'flex-start',
    marginVertical: 10,
    borderRadius: 10,
  },
  TextInputStyleClass: {
    textAlign: 'start',
    // height: 50,
    borderWidth: 1,
    // borderColor: '#9E9E9E',
    borderRadius: 10,
    backgroundColor: 'transparent',
    height: 152,
  },
  labelStyle: {
    color: colors.labelColor.grey,
    fontSize: 14,
    textAlignVertical: 'top',
  },
  inputFontStyle: {
    fontFamily: 'Fira Sans, Regular',
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'left',
    color: colors.zonoWhite.color,
  },
  closeDrawer: {
    alignSelf: 'center',
    flex: 1,
    maxWidth: 60,
    marginLeft: -30,
  },
  openDrawer: {
    alignSelf: 'flex-end',
    position: 'absolute',
    top: '36vh',
    left: '92.1vw',
  },
  arrowIcon: {
    height: 60, 
    width: 60, 
    borderRadius: 29,
  },
  borderStyle: {
    border: '1px solid #34353E',
    borderRadius: 4,
    width: 144,
    height: 50,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 6,
    marginRight: 12,
  },
  borderStyle2: {
    border: '1px solid #34353E',
    borderRadius: 4,
    minWidth: '66%',
    minHeight: 50,
    height: 'auto',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    padding: 6,
  },
  text2: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily: 'Fira Sans,'
  },
  facetValue: {
    width: 'auto',
    height: 19,
    borderRadius: 3,
    backgroundColor: '#2D7D9A',
    marginRight: 8,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  span1: {
    color: '#ffffff',
    fontSize: 13,
  },
  span2: {
    borderLeftWidth: '1px',
    borderColor: '#ffffff',
    borderType: 'solid',
    color: '#ffffff',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
  },
  toggleStyle: {
    borderRadius: 3,
    backgroundColor: '#2D2F39',
    height: 19,
    width: 24,
    display: 'flex',
    color: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  }
});

const mapDispatchToProps = {
  postProductDetails: productsOperations.postProductDetails,
};

export default connect(null, mapDispatchToProps)(ProductDetailsDrawer);
