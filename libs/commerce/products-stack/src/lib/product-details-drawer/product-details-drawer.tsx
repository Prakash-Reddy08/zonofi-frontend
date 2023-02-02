import {
  ProductDetailsInputData,
  useGetTaxCategoryQuery,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  DropDownOptions,
  fontConfig,
  SelectDropDown,
  valueRequired,
} from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import Drawer from 'react-modern-drawer';
import { StyleSheet, TouchableOpacity, View, Text } from 'react-native';
import { Divider, TextInput } from 'react-native-paper';
import ProductDetailsHeader from '../product-details-header/product-details-header';
import ProductDetailsItemInfo from '../product-details-info-item/product-details-info-item';
import ProductDetailsInputItem from '../product-details-input-item/product-details-input-item';
import ProductDetailsItem from '../product-details-item/product-details-item';
import ProductFeaturesItem from '../product-features-item/product-features-item';
/* eslint-disable-next-line */

export const emptyState = {
  title: '',
  shortTitle: '',
  description: '',
  sku: '',
  upc: '',
  hsn: '',
  price: '',
  msrp: 0,
  sortOrder: 0,
  minOrderQty: 0,
  maxOrderQty: 0,
  qtyMultiplier: 0,
  warranty: '',
  condition: '',
  baseUom: '',
  packSize: 0,
  grossWeight: 0,
  netWeight: 0,
  volume: 0,
  taxCategory: 0,
  facets: [],
  taxCategoryName: '',
};
export interface ProductDetailsDrawerProps {
  data: any;
  open: boolean;
  closeDrawer: () => void;
  editableView: boolean;
}

export const ProductDetailsDrawer: React.FC<ProductDetailsDrawerProps> = ({
  data,
  open,
  closeDrawer,
  editableView,
}) => {
  const [selected, setSelected] = useState('Details');
  const [productDetails, setProductDetails] =
    useState<ProductDetailsInputData>(emptyState);
  const [productData, setProductData] =
    useState<ProductDetailsInputData>(emptyState);
  const [focus, setFocus] = useState(false);
  const inputColor = focus
    ? colors.linkColor.color
    : colors.containerColor.color;
  const [taxResponse, setTaxResponse] = useState<DropDownOptions[]>([]);
  const tax = useGetTaxCategoryQuery();
  useEffect(() => {
    if (
      data &&
      data[0] &&
      data[0]?.productVariants &&
      data[0]?.productVariants[0]
    ) {
      setProductDetails({
        title: data[0]?.productVariants[0]?.name ?? '-',
        shortTitle: data[0]?.productVariants[0]?.shortName ?? '-',
        description: data[0]?.productVariants[0]?.shortDescription ?? '-',
        sku: data[0]?.productVariants[0]?.sku ?? '-',
        upc: data[0]?.productVariants[0]?.ean ?? '-',
        hsn: data[0]?.productVariants[0]?.hsnCode ?? '-',
        price: (data[0]?.productVariants[0]?.price / 100).toFixed(2) ?? '-',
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
        taxCategory: data[0]?.productVariants[0]?.taxCategory?.id ?? 0,
        taxCategoryName: data[0]?.productVariants[0]?.taxCategory?.name ?? 0,
        facets: data[0]?.productVariants[0]?.facets ?? [],
      });
      setProductData({
        title: data[0]?.productVariants[0]?.name ?? '-',
        shortTitle: data[0]?.productVariants[0]?.shortName ?? '-',
        description: data[0]?.productVariants[0]?.shortDescription ?? '-',
        sku: data[0]?.productVariants[0]?.sku ?? '-',
        upc: data[0]?.productVariants[0]?.ean ?? '-',
        hsn: data[0]?.productVariants[0]?.hsnCode ?? '-',
        price: (data[0]?.productVariants[0]?.price / 100).toFixed(2) ?? '-',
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
        taxCategoryName: data[0]?.productVariants[0]?.taxCategory?.name ?? 0,
        taxCategory: data[0]?.productVariants[0]?.taxCategory?.id ?? 0,
        facets: data[0]?.productVariants[0]?.facets ?? [],
      });
    } else {
      setProductData(emptyState);
    }
  }, [data]);
  const taxCategory = () => {
    if (tax && tax?.data) {
      setTaxResponse(
        tax?.data?.map((item) => {
          return { mainText: item?.name ?? '', id: item?.id.toString() ?? '' };
        })
      );
    }
  };

  const onSelectTaxCategory = (id: string) => {
    const tax = taxResponse?.find((x) => x.id == id)?.mainText;
    setProductData({
      ...productData,
      taxCategory: Number(id),
      taxCategoryName: tax,
    });
    // dispatch(updateSelectedScheme(SCHEMES_LIST[Number(id)]));
  };
  useEffect(() => {
    if (tax.isSuccess && tax.data) taxCategory();
  }, [tax]);

  console.log(taxResponse, 'tax Response');
  const viewData = [
    {
      heading: 'Description',
      content: <Text style={styles.text}>{productDetails?.description}</Text>,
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
            value={productDetails?.sku}
          />
          <ProductDetailsItemInfo title={'UPC'} value={productDetails?.upc} />
          <ProductDetailsItemInfo
            title={'HSN CODE'}
            value={productDetails?.hsn}
          />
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
            value={`₹${productDetails?.price}`}
          />
          <ProductDetailsItemInfo title={'UPC'} value={productDetails?.upc} />
          <ProductDetailsItemInfo
            title={'Tax Code'}
            value={productDetails?.taxCategoryName}
          />
        </View>
      ),
    },
    {
      heading: 'Features',
      content: (
        <View>
          {
            // productDetails?.facets?.length > 0 ? (
            productDetails?.facets?.map((item) => {
              return (
                <ProductFeaturesItem
                  domain={item?.name}
                  domainValue={item?.values
                    ?.map((x) => x?.facetValueCode)
                    .join(', ')}
                />
              );
            })
            // ) : (
            // <ProductFeaturesItem domain={'-'} domainValue={'-'} />
            // )
          }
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
              // disabled={!enableIcon}
              validation={[valueRequired]}
            />
            <ProductDetailsInputItem
              label={'Short Title'}
              initialValue={productData?.shortTitle ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, shortTitle: text })
              }
              // disabled={!enableIcon}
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
              onChangeText={(text: any) =>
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
              // disabled={!enableIcon}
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
              disabled={data}
              validation={[valueRequired]}
            />
            <ProductDetailsInputItem
              label={'UPC'}
              initialValue={productData?.upc ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, upc: text })
              }
              // disabled={!enableIcon}
            />
          </View>
          <ProductDetailsInputItem
            label={'HSN Code'}
            initialValue={productData?.hsn ?? '-'}
            onChangeText={(text) =>
              setProductData({ ...productData, hsn: text })
            }
            // disabled={!enableIcon}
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
              // disabled={!enableIcon}
            />
            <ProductDetailsInputItem
              label={'MSRP'}
              initialValue={productData?.msrp ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, msrp: text })
              }
              // disabled={!enableIcon}
            />
          </View>
          <View style={{ marginTop: '1%', width: '48%' }}>
            <SelectDropDown
              title={'TAX Code'}
              optionList={taxResponse}
              multiSelect={false}
              initialValue={taxResponse?.filter(
                (x) => x?.id === productData?.taxCategory.toString()
                // (x)=>x?.mainText===productData?.
              )}
              onSelect={onSelectTaxCategory}
            />
          </View>
        </View>
      ),
    },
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
                value={productDetails?.sortOrder}
              />
            </View>
            <ProductDetailsItemInfo
              title={'Min Order Qty'}
              value={productDetails?.minOrderQty}
            />
          </View>
          <View style={{ justifyContent: 'space-between' }}>
            <ProductDetailsItemInfo
              title={'Max Order Qty'}
              value={productDetails?.maxOrderQty}
            />
            <ProductDetailsItemInfo
              title={'Qty Multiplier'}
              value={productDetails?.qtyMultiplier}
            />
          </View>
          <View style={{ justifyContent: 'space-between' }}>
            <ProductDetailsItemInfo
              title={'Warranty'}
              value={productDetails?.warranty}
            />
            <ProductDetailsItemInfo
              title={'Condition'}
              value={productDetails?.condition}
            />
          </View>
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
            value={productDetails?.baseUom}
          />
          <ProductDetailsItemInfo
            title={'Pack Size'}
            value={productDetails?.packSize}
          />
          <ProductDetailsItemInfo title={''} value={''} />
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
            value={productDetails?.grossWeight}
          />
          <ProductDetailsItemInfo
            title={'Net Weight'}
            value={productDetails?.netWeight}
          />
          <ProductDetailsItemInfo
            title={'Volume'}
            value={productDetails?.volume}
          />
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
              initialValue={productData?.sortOrder.toString() ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, sortOrder: text })
              }
              // disabled={!enableIcon}
            />
            <ProductDetailsInputItem
              label={'Min Order Qty'}
              initialValue={productData?.minOrderQty.toString() ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, minOrderQty: text })
              }
              // disabled={!enableIcon}
            />
          </View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Max Order Qty'}
              initialValue={productData?.maxOrderQty.toString() ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, maxOrderQty: text })
              }
              // disabled={!enableIcon}
            />
            <ProductDetailsInputItem
              label={'Qty Multiplier'}
              initialValue={productData?.qtyMultiplier.toString() ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, qtyMultiplier: text })
              }
              // disabled={!enableIcon}
            />
          </View>
          <View style={styles.rowStyle}>
            <ProductDetailsInputItem
              label={'Warranty Information'}
              initialValue={productData?.warranty ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, warranty: text })
              }
              // disabled={!enableIcon}
            />
            <ProductDetailsInputItem
              label={'Condition'}
              initialValue={productData?.condition ?? '-'}
              onChangeText={(text) =>
                setProductData({ ...productData, condition: text })
              }
              // disabled={!enableIcon}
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
            initialValue={productData?.baseUom ?? '-'}
            onChangeText={(text: any) =>
              setProductData({ ...productData, baseUom: text })
            }
            // disabled={!enableIcon}
          />
          <ProductDetailsInputItem
            label={'Pack Size'}
            initialValue={productData?.packSize.toString() ?? '-'}
            onChangeText={(text: any) =>
              setProductData({ ...productData, packSize: text })
            }
            // disabled={!enableIcon}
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
              onChangeText={(text: any) =>
                setProductData({ ...productData, grossWeight: text })
              }
              // disabled={!enableIcon}
            />
            <ProductDetailsInputItem
              label={'Net Weight'}
              initialValue={productData?.netWeight}
              onChangeText={(text: any) =>
                setProductData({ ...productData, netWeight: text })
              }
              // disabled={!enableIcon}
            />
          </View>
          <ProductDetailsInputItem
            label={'Volume'}
            initialValue={productData?.volume}
            onChangeText={(text: any) =>
              setProductData({ ...productData, volume: text })
            }
            // disabled={!enableIcon}
          />
        </View>
      ),
    },
  ];
  // const FacetData = [
  //   {
  //     heading: 'Add Facets',
  //     content: (
  //       <View>
  //         {facetDataVariable?.map((obj) => {
  //           const limit =
  //             selectedFacetData?.filter((x) => x.id === obj.id.toString())[0]
  //               ?.limit ?? 2;
  //           const toggleValues = (id) => {
  //             const limit = selectedFacetData?.filter((x) => x.id === id)[0]
  //               .limit;
  //             if (limit === 2) {
  //               const newFacetData = selectedFacetData?.map((obj) => {
  //                 if (obj.id === id) {
  //                   return { ...obj, limit: obj?.values?.length };
  //                 }
  //                 return obj;
  //               });
  //               setSelectedFacetData(newFacetData);
  //             } else {
  //               const newFacetData = selectedFacetData?.map((obj) => {
  //                 if (obj.id === id) {
  //                   return { ...obj, limit: 2 };
  //                 }
  //                 return obj;
  //               });
  //               setSelectedFacetData(newFacetData);
  //             }
  //           };
  //           const onDeleteFacetValue = (id, value, name) => {
  //             let newFacetValues;
  //             let newFacetData = selectedFacetData?.map((obj) => {
  //               if (obj.id === id) {
  //                 newFacetValues = obj.values?.filter((obj) => obj !== value);
  //                 setSelectedFacetValues(newFacetValues);
  //                 return { ...obj, values: newFacetValues };
  //               }
  //               return obj;
  //             });
  //             if (newFacetValues?.length === 0) {
  //               newFacetData = selectedFacetData?.filter((x) => x.id !== id);
  //               setSelectedFacetData(newFacetData);
  //             }
  //             setSelectedFacetData(newFacetData);
  //             let facetValues;
  //             const newFacets = facets?.map((obj) => {
  //               if (obj.name === name) {
  //                 facetValues = obj.facetValues.filter(
  //                   (x) => x.facetValue !== value
  //                 );
  //                 return { ...obj, facetValues };
  //               }
  //               return obj;
  //             });
  //             setFacets(newFacets);
  //             if (facetValues.length === 0) {
  //               const newFacets = facets?.filter((i) => i.name !== name);
  //               setFacets(newFacets);
  //             }
  //           };
  //           const onDeleteFacet = (id, name) => {
  //             const newFacetData = selectedFacetData?.filter(
  //               (x) => x.id !== id
  //             );
  //             setSelectedFacetData(newFacetData);
  //             const newFacets = facets?.filter((i) => i.name !== name);
  //             setFacets(newFacets);
  //           };
  //           const setVisible = (id) => {
  //             const newSelectedFacetData = selectedFacetData?.map((obj) => {
  //               if (obj.id === id) {
  //                 return { ...obj, isDisabled: false };
  //               }
  //               return obj;
  //             });
  //             setSelectedFacetData(newSelectedFacetData);
  //           };

  //           return (
  //             <View style={styles.rowStyle2}>
  //               <View style={styles.borderStyle}>
  //                 <Text style={styles.text}>Name</Text>
  //                 <Text style={styles.text2}>{obj.name}</Text>
  //               </View>
  //               <View style={styles.borderStyle2}>
  //                 <Text style={styles.text}>Value</Text>
  //                 {
  //                   <View
  //                     style={{
  //                       display: 'flex',
  //                       flexDirection: 'row',
  //                       maxWidth: 265,
  //                       flexWrap: 'wrap',
  //                     }}
  //                   >
  //                     {obj.values.slice(0, limit).map((item) => (
  //                       <View style={styles.facetValue}>
  //                         <Text style={styles.span1}>
  //                           {'  '}
  //                           {!_.isUndefined(item?.facetValue)
  //                             ? titleTruncate(item?.facetValue, 15)
  //                             : item}
  //                           {'  '}
  //                         </Text>
  //                         <Pressable
  //                           style={styles.span2}
  //                           disabled={obj?.isDisabled}
  //                           onPress={() =>
  //                             onDeleteFacetValue(obj.id, item, obj.name)
  //                           }
  //                         >
  //                           <Text style={{ color: '#ffffff' }}>✖</Text>
  //                         </Pressable>
  //                       </View>
  //                     ))}
  //                     {obj?.values?.length > 2 && (
  //                       <Pressable
  //                         style={styles.toggleStyle}
  //                         onPress={() => toggleValues(obj?.id)}
  //                       >
  //                         {limit > 2 ? (
  //                           <Text style={{ color: '#ffffff' }}>-</Text>
  //                         ) : (
  //                           <Text style={{ color: '#ffffff' }}>
  //                             +{obj.values.length - 2}
  //                           </Text>
  //                         )}
  //                       </Pressable>
  //                     )}
  //                   </View>
  //                 }
  //               </View>
  //               <View
  //                 style={{ justifyContent: 'space-between', marginLeft: 10 }}
  //               >
  //                 <View
  //                   style={{
  //                     height: 24,
  //                     width: 24,
  //                     borderRadius: 12,
  //                     backgroundColor: '#9295A51A',
  //                     justifyContent: 'center',
  //                     alignItems: 'center',
  //                     alignSelf: 'center',
  //                   }}
  //                 >
  //                   <Icon
  //                     type={'feather'}
  //                     name={'edit-2'}
  //                     size={11}
  //                     color={'#FFFFFF'}
  //                     onPress={() => setVisible(obj.id)}
  //                     style={{ alignSelf: 'center' }}
  //                   />
  //                 </View>
  //                 <View
  //                   style={{
  //                     height: 24,
  //                     width: 24,
  //                     borderRadius: 12,
  //                     backgroundColor: '#9295A51A',
  //                     justifyContent: 'center',
  //                     alignItems: 'center',
  //                     alignSelf: 'center',
  //                   }}
  //                 >
  //                   <Icon
  //                     type={'antdesign'}
  //                     name={'delete'}
  //                     size={11}
  //                     color={'#FFFFFF'}
  //                     onPress={() => {
  //                       setTimeout(() => {
  //                         onDeleteFacet(obj?.id, obj?.name);
  //                       }, 500);
  //                     }}
  //                     style={{ alignSelf: 'center' }}
  //                   />
  //                 </View>
  //               </View>
  //             </View>
  //           );
  //         })}
  //         <View style={styles.rowStyle}>
  //           {/* {input.map((item) => addProduct)} */}
  //           <View style={{ marginTop: '1%', width: '46%' }}>
  //             <SelectDropDown
  //               title={'Name'}
  //               optionList={FACET_LIST}
  //               multiSelect={false}
  //               selected={selectedFacetName?.name}
  //               resetValues={resetValues}
  //               onSelect={onSelectFacetList}
  //             />
  //           </View>
  //           <View style={{ marginTop: '1%', width: '46%' }}>
  //             <SelectDropDown
  //               title={'Value'}
  //               optionList={facetValuesList}
  //               multiSelect={true}
  //               resetValues={resetValues}
  //               // setSelectedValues={setSelectedValues}
  //               onSelect={onSelectFacetValueList}
  //             />
  //           </View>
  //           <Pressable onPress={setFacetData} style={{ alignSelf: 'center' }}>
  //             <Icon
  //               type={'antdesign'}
  //               name={'pluscircle'}
  //               color={'#2D2F39'}
  //               size={24}
  //               // style={{ marginTop: '1%', }}
  //               // style={{ borderColor: '#2D2F39', borderWidth: 1 }}
  //               // onPress={addProduct}
  //             />
  //           </Pressable>
  //         </View>
  //       </View>
  //     ),
  //   },
  // ];

  const toggleSwitch = (screen: string) => {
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
          <>
            {/* {editableView ? (
                <View>
                  {FacetData.map((item, key) => (
                    <ProductDetailsItem
                      key={key}
                      heading={item.heading}
                      content={item.content}
                    />
                  ))}
                </View>
              ) : (
            <View />
             )}  */}
          </>
        );

      default:
        return (
          <View>
            {viewData.map((item, key) => (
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
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.closeDrawer}
          onPress={() => {
            closeDrawer();
            // setFacetEdit(false);
          }}
        >
          {/* <Image source={{ uri: SVGS.CloseDrawer }} style={styles.arrowIcon} /> */}
        </TouchableOpacity>
        <View style={{ flex: 2 }}>
          {/* {editableView ? (
            <CreateProductHeader
              enable={enableIcon}
              create={isCreate}
              createProduct={productCreation}
              setProductData={setProductData}
              setFacetEdit={setFacetEdit}
              isValid={isValid}
            />
          ) : ( */}
          <ProductDetailsHeader
            closeDrawer={closeDrawer}
            // setFacetEdit={setFacetEdit}
          />
          {/* )} */}
          <Divider style={styles.divider} />
          {/* {!enableIcon ? ( */}
          <View style={styles.productName}>
            <Text style={styles.regular}>{productDetails?.title}</Text>
          </View>
          {/* ) : (
            <View style={styles.productName}>
              <Text style={styles.regular}></Text>
            </View>
          )} */}
          <View style={styles.tabView}>
            <TouchableOpacity
              onPress={() => {
                setSelected('Details');
              }}
            >
              <Text
                style={
                  selected === 'Details' ? styles.highlight : styles.medium
                }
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
          <div
            style={{
              overflowY: 'scroll',
              overflowX: 'hidden',
              height: '88vh',
            }}
          >
            <View style={{ paddingBottom: 265, height: 'auto' }}>
              {toggleSwitch(selected)}
            </View>
          </div>
        </View>
      </View>
    </Drawer>
  );
};

const styles = StyleSheet.create({
  medium: {
    fontsize: 12,
    ...fontConfig.default.medium,
    color: '#FFFFFF',
  },
  highlight: {
    fontsize: 12,
    ...fontConfig.default.medium,
    color: '#64E6BA',
  },
  underline: {
    height: 2,
    backgroundColor: '#64E6BA',
    marginTop: '1%',
    borderRadius: 6,
  },
  text: {
    ...fontConfig.default.regular,
    fontSize: 13,
    color: '#9295A5',
    lineHeight: 18,
  },
  container: {
    diplay: 'flex',
    flexDirection: 'row',
    minHeight: '100vh',
  },
  drawer: {
    width: '35%',
    backgroundColor: '#21222B',
    zIndex: 999999,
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
  regular: {
    fontSize: 20,
    ...fontConfig.default.regular,
    color: '#FFFFFF',
  },
  closeDrawer: {
    alignSelf: 'center',
    flex: 1,
    maxWidth: 60,
    marginLeft: -36,
  },
  arrowIcon: {
    width: 36,
    height: 121,
  },
  divider: {
    height: 2,
    backgroundColor: '#9295A533',
    marginHorizontal: '3.5%',
  },
  rowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // alignItems: 'center',
    alignItems: 'flex-start',
  },
  MainContainer: {
    justifyContent: 'flex-start',
    marginVertical: 10,
    borderRadius: 10,
  },

  TextInputStyleClass: {
    // textAlign: 'start',
    borderWidth: 1,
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
});
export default ProductDetailsDrawer;
