import React, { useEffect, useState } from 'react';
import EStyleSheet from 'react-native-extended-stylesheet';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import {
  Text,
  TouchableOpacity,
  View,
  Pressable,
  Image,
  Modal,
} from 'react-native';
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

// removed seller store

// import {
//   Facet,
//   getEditState,
//   getFacetState,
//   productsOperations,
//   useAppSelector,
// } from '@zonofi/seller-store';
// import _ from 'lodash';
import { AlertMessage } from '../AlertMessage';
import { valueRequired } from '../validation-rules';
import { Option } from '../drop-down';
import { SVGS } from '../Assets';
import { titleTruncate } from '../helpers';

interface ProductDetailsInputData {
  title: string;
  shortTitle: string;
  description: string;
  sku: string;
  upc: string;
  hsn: string;
  price: string;
  msrp?: number;
  sortOrder: number;
  minOrderQty: number;
  maxOrderQty: number;
  qtyMultiplier: number;
  warranty: string;
  condition: string;
  baseUom: string;
  packSize: number;
  grossWeight: number;
  netWeight: number;
  volume: number;
  taxCategory?: number;
  // facets?: Facet[];
  taxCategoryName: string;
}

interface facetDataObj {
  id: string;
  name: string;
  values: string[];
  limit: number;
  isDisabled: boolean;
}
interface facetObj {
  name: string;
  facetCode: string;
  facetValues: {
    facetValue: string;
    facetValueCode: string;
  }[];
}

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
  facet: [],
  taxCategoryName: '',
};

interface Name {
  name: string;
  id: number;
}

interface Value {
  facetValue: string;
  id: number;
}

const ProductDetailsDrawer = (props) => {
  // const {
  //   open,
  //   closeDrawer,
  //   data,
  //   enableIcon,
  //   postProductDetails,
  //   workspaceId,
  //   editableView,
  //   emptyView,
  //   getTaxCategory,
  // } = props;

  // const [selectedFacetName, setSelectedFacetName] = useState<Name>();
  // const [selectedFacetValues, setSelectedFacetValues] = useState<Value[]>([]);
  // const [selectedFacetData, setSelectedFacetData] = useState<facetDataObj[]>(
  //   []
  // );
  // const [resetValues, setResetValues] = useState(false);
  // const [selected, setSelected] = useState('Details');
  // const [focus, setFocus] = useState(false);
  // const [isCreate, setIsCreate] = useState(false);
  // const [isValid, setIsValid] = useState(false);
  // const [productDetails, setProductDetails] =
  //   useState<ProductDetailsInputData>(emptyState);
  // const inputColor = focus
  //   ? colors.linkColor.color
  //   : colors.containerColor.color;
  // const [productData, setProductData] =
  //   useState<ProductDetailsInputData>(emptyState);
  // const [taxResponse, setTaxResponse] = useState<Option[]>();
  // // const [facetList, setFacetList] = useState<Facet[]>();
  // // const facetData = useAppSelector(getFacetState);
  // const [facetId, setFacetId] = useState(0);
  // const [facetValueId, setFacetValueId] = useState(0);
  // const [facetValuesList, setFacetValuesList] = useState<Option[]>();
  // const [facets, setFacets] = useState<facetObj[]>([]);
  // const [facetEdit, setFacetEdit] = useState(false);
  // // const editProductDetails = useAppSelector(getEditState);

  // useEffect(() => {
  //   if (
  //     data &&
  //     data[0] &&
  //     data[0]?.productVariants &&
  //     data[0]?.productVariants[0]
  //   ) {
  //     setProductDetails({
  //       title: data[0]?.productVariants[0]?.name ?? '-',
  //       shortTitle: data[0]?.productVariants[0]?.shortName ?? '-',
  //       description: data[0]?.productVariants[0]?.shortDescription ?? '-',
  //       sku: data[0]?.productVariants[0]?.sku ?? '-',
  //       upc: data[0]?.productVariants[0]?.ean ?? '-',
  //       hsn: data[0]?.productVariants[0]?.hsnCode ?? '-',
  //       price: (data[0]?.productVariants[0]?.price / 100).toFixed(2) ?? '-',
  //       // msrp: 0,
  //       sortOrder: data[0]?.productVariants[0]?.sortOrder ?? '-',
  //       minOrderQty: data[0]?.productVariants[0]?.minOrderQty ?? '-',
  //       maxOrderQty: data[0]?.productVariants[0]?.maxOrderQty ?? '-',
  //       qtyMultiplier: data[0]?.productVariants[0]?.qtyMultiplier ?? '-',
  //       warranty: data[0]?.productVariants[0]?.warrentyInformation ?? '-',
  //       condition: data[0]?.productVariants[0]?.condition ?? '-',
  //       baseUom: data[0]?.productVariants[0]?.baseUom ?? '-',
  //       packSize: data[0]?.productVariants[0]?.packSize ?? '-',
  //       grossWeight: data[0]?.productVariants[0]?.grossWeight ?? '-',
  //       netWeight: data[0]?.productVariants[0]?.netWeight ?? '-',
  //       volume: data[0]?.productVariants[0]?.volume ?? '-',
  //       taxCategory: data[0]?.productVariants[0]?.taxCategory?.id ?? 0,
  //       taxCategoryName: data[0]?.productVariants[0]?.taxCategory?.name ?? 0,
  //       facets: data[0]?.productVariants[0]?.facets ?? [],
  //     });
  //     setProductData({
  //       title: data[0]?.productVariants[0]?.name ?? '-',
  //       shortTitle: data[0]?.productVariants[0]?.shortName ?? '-',
  //       description: data[0]?.productVariants[0]?.shortDescription ?? '-',
  //       sku: data[0]?.productVariants[0]?.sku ?? '-',
  //       upc: data[0]?.productVariants[0]?.ean ?? '-',
  //       hsn: data[0]?.productVariants[0]?.hsnCode ?? '-',
  //       price: (data[0]?.productVariants[0]?.price / 100).toFixed(2) ?? '-',
  //       // msrp: 0,
  //       sortOrder: data[0]?.productVariants[0]?.sortOrder ?? '-',
  //       minOrderQty: data[0]?.productVariants[0]?.minOrderQty ?? '-',
  //       maxOrderQty: data[0]?.productVariants[0]?.maxOrderQty ?? '-',
  //       qtyMultiplier: data[0]?.productVariants[0]?.qtyMultiplier ?? '-',
  //       warranty: data[0]?.productVariants[0]?.warrentyInformation ?? '-',
  //       condition: data[0]?.productVariants[0]?.condition ?? '-',
  //       baseUom: data[0]?.productVariants[0]?.baseUom ?? '-',
  //       packSize: data[0]?.productVariants[0]?.packSize ?? '-',
  //       grossWeight: data[0]?.productVariants[0]?.grossWeight ?? '-',
  //       netWeight: data[0]?.productVariants[0]?.netWeight ?? '-',
  //       volume: data[0]?.productVariants[0]?.volume ?? '-',
  //       taxCategoryName: data[0]?.productVariants[0]?.taxCategory?.name ?? 0,
  //       taxCategory: data[0]?.productVariants[0]?.taxCategory?.id ?? 0,
  //       facets: data[0]?.productVariants[0]?.facets ?? [],
  //     });
  //     setIsCreate(false);
  //   } else {
  //     setProductData(emptyState);
  //     setIsCreate(true);
  //   }
  // }, [data]);

  // useEffect(() => {
  //   editableView &&
  //     setTimeout(() => {
  //       setFacetEdit(true);
  //     }, 1500);
  //   const newFacetData = selectedFacetData?.map((x) => ({
  //     ...x,
  //     isDisabled: true,
  //   }));
  //   setSelectedFacetData(newFacetData);
  // }, [editableView]);

  // useEffect(() => {
  //   setIsValid(
  //     [productData?.title, productData?.sku]?.filter((x) => _.isEmpty(x))
  //       .length === 0 && productData?.taxCategory !== 0
  //   );
  // }, [productData?.title, productData?.sku, productData?.taxCategory]);

  // useEffect(() => {
  //   let facetDataList = [];
  //   let facetList = [];
  //   let id = 0;
  //   if (facetEdit) {
  //     productData?.facets?.forEach((obj) => {
  //       const facetvaluesList = obj?.values?.map((x) => x.facetValue);
  //       const newFacetObj: facetDataObj = {
  //         id: id.toString(),
  //         name: obj?.name,
  //         values: facetvaluesList,
  //         limit: 2,
  //         isDisabled: true,
  //       };
  //       facetDataList?.push(newFacetObj);

  //       const facetValues = obj?.values?.map((x) => ({
  //         facetValue: x?.facetValue,
  //         facetValueCode: x?.facetValueCode.toString(),
  //       }));
  //       const facetStructure = {
  //         name: obj?.name,
  //         facetCode: obj.facetCode,
  //         facetValues: facetValues,
  //       };
  //       facetList?.push(facetStructure);
  //       id += 1;
  //     });
  //     setSelectedFacetData(facetDataList);
  //     setFacets(facetList);
  //   } else {
  //     setSelectedFacetData([]);
  //     setFacets([]);
  //     facetDataList = [];
  //     facetList = [];
  //   }
  // }, [facetEdit]);

  // const getData = async (id: number) => {
  //   const obj = {
  //     parentSku: productData?.sku,
  //     name: productData?.title,
  //     productVariants: [
  //       {
  //         name: productData?.title,
  //         sku: productData?.sku,
  //         sortOrder: productData?.sortOrder,
  //         shortName: productData?.shortTitle,
  //         shortDescription: productData?.description,
  //         listPrice: Number(productData?.price) * 100,
  //         taxCategoryId: productData?.taxCategory,
  //         // erpId: productData?.,
  //         // vairantCode: '00037',
  //         // saleUOM: 'PCS',
  //         ean: productData?.upc,
  //         hsnCode: productData?.hsn,
  //         baseUom: productData?.baseUom,
  //         packSize: productData?.packSize,
  //         minOrderQty: productData?.minOrderQty,
  //         maxOrderQty: productData?.maxOrderQty,
  //         qtyMultiplier: productData?.qtyMultiplier,
  //         grossWeight: productData?.grossWeight,
  //         netWeight: productData?.netWeight,
  //         volume: productData?.volume,
  //         warrentyInformation: productData?.warranty,
  //         condition: productData?.condition,
  //         facets: facets,
  //       },
  //     ],
  //     customFields: {},
  //     productAttributes: [
  //       {
  //         baseUom: '01',
  //         packSize: 10,
  //       },
  //     ],
  //   };
  //   const res = await postProductDetails(obj, workspaceId);
  //   console.log(editProductDetails, 'editProductDetails');
  //   if (res && editProductDetails) {
  //     AlertMessage('Product Edited', 'Product Edited Successfully', true);
  //   } else {
  //     AlertMessage('Product Created', 'Product Created Successfully', true);
  //   }
  // };

  // const setFacetValues = (value: string) => {
  //   const facetValue = facetValuesList?.filter((x) => x?.id === value)[0];
  //   const isIncludes = selectedFacetValues?.some(
  //     (x) => x?.id === Number(facetValue?.id)
  //   );

  //   if (isIncludes) {
  //     const newFacetValues = selectedFacetValues?.filter(
  //       (x) => x?.id !== Number(facetValue?.id)
  //     );
  //     setSelectedFacetValues(newFacetValues);
  //   } else if (value) {
  //     setSelectedFacetValues([
  //       ...selectedFacetValues,
  //       { facetValue: facetValue?.mainText, id: Number(facetValue?.id) },
  //     ]);
  //   }
  // };

  // const setFacetName = (value: string) => {
  //   const facet = FACET_LIST?.filter((x) => x?.id === value)[0];
  //   setSelectedFacetName({ name: facet?.mainText, id: Number(facet?.id) });
  // };

  // const setFacetData = () => {
  //   setResetValues(true);
  //   if (selectedFacetName?.name === '' || selectedFacetValues?.length === 0) {
  //     return;
  //   }
  //   const isIncludedName = selectedFacetData?.some(
  //     (x) => x?.name === selectedFacetName?.name
  //   );
  //   const included = facets?.some((x) => x.name === selectedFacetName?.name);

  //   const valuesList = selectedFacetValues.map((x) => x.id);
  //   const facet = facetData?.filter((x) => x.id === selectedFacetName?.id)?.[0];
  //   const facetValues = facet?.values?.map(
  //     (x) =>
  //       valuesList?.includes(x.id) && {
  //         facetValue: x.facetValue,
  //         facetValueCode: x.facetValueCode.toString(),
  //       }
  //   );
  //   const facetValuesList = facetValues?.filter((x) => x?.facetValue);
  //   if (included) {
  //     const newFacets = facets?.map((obj) => {
  //       if (obj?.name === selectedFacetName?.name) {
  //         return { ...obj, facetValues: facetValuesList };
  //       }
  //       return obj;
  //     });
  //     setFacets(newFacets);
  //   } else {
  //     const facetStructure = {
  //       name: selectedFacetName.name,
  //       facetCode: facet?.facetCode.toString(),
  //       facetValues: facetValuesList,
  //     };
  //     setFacets([...facets, facetStructure]);
  //   }

  //   const facetvaluesList = selectedFacetValues.map((x) => x.facetValue);

  //   if (isIncludedName) {
  //     const newSelectedFacetData = selectedFacetData.map((obj) => {
  //       if (obj?.name === selectedFacetName?.name) {
  //         const values = [...facetvaluesList, ...obj.values]?.filter(
  //           (each, index, array) => array?.indexOf(each) === index
  //         );
  //         return { ...obj, values };
  //       }
  //       return obj;
  //     });
  //     setSelectedFacetData(newSelectedFacetData);
  //   } else {
  //     const newFacetObj: facetDataObj = {
  //       id: (selectedFacetData?.length + 1).toString(),
  //       name: selectedFacetName?.name,
  //       values: facetvaluesList,
  //       limit: 2,
  //       isDisabled: true,
  //     };

  //     setSelectedFacetData([...selectedFacetData, newFacetObj]);
  //   }
  //   setSelectedFacetValues([]);
  //   setSelectedFacetName({ name: '', id: 0 });
  // };

  // const taxCategory = async () => {
  //   const taxDetails = await getTaxCategory();
  //   setTaxResponse(
  //     taxDetails?.map((item) => {
  //       return { mainText: item?.name ?? '', id: item?.id.toString() ?? '' };
  //     })
  //   );
  // };

  // useEffect(() => {
  //   taxCategory();
  // }, []);

  // useEffect(() => {
  //   editableView &&
  //     setTimeout(() => {
  //       setFacetEdit(true);
  //     }, 1500);
  // }, [editableView]);

  // const productCreation = () => {
  //   console.log(isValid, 'isValid');
  //   if (isValid) {
  //     getData(workspaceId);
  //     closeDrawer();
  //   } else {
  //     AlertMessage('ERROR', 'Please fill the mandatory fields');
  //     console.log('alert message');
  //   }
  // };

  // const onSelectTaxCategory = (id: string) => {
  //   const tax = taxResponse.find((x) => x.id == id).mainText;
  //   setProductData({
  //     ...productData,
  //     taxCategory: Number(id),
  //     taxCategoryName: tax,
  //   });
  //   // dispatch(updateSelectedScheme(SCHEMES_LIST[Number(id)]));
  // };

  // // const FACET_LIST = [
  // //   { mainText: 'Brand', id: '1' },
  // //   { mainText: 'Color', id: '2' },
  // //   { mainText: 'Drug', id: '3' },
  // //   { mainText: 'Molecule', id: '4' },
  // //   { mainText: 'GST 18%', id: '5' },
  // //   { mainText: 'Fixed Value 3', id: '6' },
  // //   { mainText: 'Fixed Value 4', id: '7' },
  // // ];
  // const FACET_LIST = facetData?.map((item) => {
  //   return { mainText: item?.name, id: item?.id.toString() };
  // });

  // const onSelectFacetList = (id: string) => {
  //   setFacetId(Number(id));
  //   const facet = facetData?.find((x) => x?.id.toString() === id);
  //   setFacetValuesList(
  //     facet?.values?.map((item) => {
  //       return { mainText: item?.facetValue, id: item?.id.toString() };
  //     })
  //   );
  //   setResetValues(true);
  //   setFacetName(facet?.id.toString());
  //   setTimeout(() => {
  //     setResetValues(false);
  //   }, 1000);
  //   setSelectedFacetValues([]);
  // };

  // const onSelectFacetValueList = (id: string) => {
  //   setFacetValueId(Number(id));
  //   const facetValue = facetValuesList?.find((x) => x?.id.toString() === id);
  //   setFacetValues(facetValue?.id);
  // };

  // const facetDataVariable = facetEdit ? selectedFacetData : productData?.facets;

  // const viewData = [
  //   {
  //     heading: 'Description',
  //     content: <Text style={styles.text}>{productDetails?.description}</Text>,
  //   },
  //   {
  //     heading: 'Identifiers',
  //     content: (
  //       <View
  //         style={{
  //           flexDirection: 'row',
  //           justifyContent: 'space-between',
  //           borderWidth: 1,
  //           borderRadius: 6,
  //           borderColor: '#373943',
  //           paddingHorizontal: '3%',
  //           alignItems: 'center',
  //           paddingVertical: '3%',
  //         }}
  //       >
  //         <ProductDetailsItemInfo
  //           title={'SKU CODE'}
  //           value={productDetails?.sku}
  //         />
  //         <ProductDetailsItemInfo title={'UPC'} value={productDetails?.upc} />
  //         <ProductDetailsItemInfo
  //           title={'HSN CODE'}
  //           value={productDetails?.hsn}
  //         />
  //       </View>
  //     ),
  //   },
  //   {
  //     heading: 'Pricing',
  //     content: (
  //       <View
  //         style={{
  //           flexDirection: 'row',
  //           justifyContent: 'space-between',
  //           borderWidth: 1,
  //           borderRadius: 6,
  //           borderColor: '#373943',
  //           paddingHorizontal: '3%',
  //           alignItems: 'center',
  //           paddingVertical: '3%',
  //         }}
  //       >
  //         <ProductDetailsItemInfo
  //           title={'PRICE'}
  //           value={`₹${productDetails?.price}`}
  //         />
  //         <ProductDetailsItemInfo title={'UPC'} value={productDetails?.upc} />
  //         <ProductDetailsItemInfo
  //           title={'Tax Code'}
  //           value={productDetails?.taxCategoryName}
  //         />
  //       </View>
  //     ),
  //   },
  //   {
  //     heading: 'Features',
  //     content: (
  //       <View>
  //         {productDetails?.facets?.length > 0 ? (
  //           productDetails?.facets?.map((item) => {
  //             return (
  //               <ProductFeaturesItem
  //                 domain={item?.name}
  //                 domainValue={item?.values
  //                   .map((x) => x.facetValueCode)
  //                   .join(', ')}
  //               />
  //             );
  //           })
  //         ) : (
  //           <ProductFeaturesItem domain={'-'} domainValue={'-'} />
  //         )}
  //       </View>
  //     ),
  //   },
  // ];

  // const viewListing = [
  //   {
  //     heading: 'Product Attributes',
  //     content: (
  //       <View
  //         style={{
  //           borderWidth: 1,
  //           borderRadius: 6,
  //           borderColor: '#373943',
  //         }}
  //       >
  //         <View style={styles.attributes}>
  //           <ProductDetailsItemInfo
  //             title={'Sort Order'}
  //             value={productDetails?.sortOrder}
  //           />
  //           <ProductDetailsItemInfo
  //             title={'Max Order Qty'}
  //             value={productDetails?.maxOrderQty}
  //           />
  //           <ProductDetailsItemInfo
  //             title={'Warranty'}
  //             value={productDetails?.warranty}
  //           />
  //         </View>
  //         <View style={styles.attributes}>
  //           <ProductDetailsItemInfo
  //             title={'Min Order Qty'}
  //             value={productDetails?.minOrderQty}
  //           />

  //           <ProductDetailsItemInfo
  //             title={'Qty Multiplier'}
  //             value={productDetails?.qtyMultiplier}
  //           />
  //           <ProductDetailsItemInfo
  //             title={'Condition'}
  //             value={productDetails?.condition}
  //           />
  //         </View>
  //       </View>
  //     ),
  //   },
  //   {
  //     heading: 'Base Unit And Pack Size',
  //     content: (
  //       <View
  //         style={{
  //           flexDirection: 'row',
  //           justifyContent: 'space-between',
  //           borderWidth: 1,
  //           borderRadius: 6,
  //           borderColor: '#373943',
  //           paddingHorizontal: '3%',
  //           alignItems: 'center',
  //           paddingVertical: '3%',
  //           paddingRight: '10%',
  //         }}
  //       >
  //         <ProductDetailsItemInfo
  //           title={'Base UOM'}
  //           value={productDetails?.baseUom}
  //         />
  //         <ProductDetailsItemInfo
  //           title={'Pack Size'}
  //           value={productDetails?.packSize}
  //         />
  //         <ProductDetailsItemInfo title={''} value={''} />
  //       </View>
  //     ),
  //   },
  //   {
  //     heading: 'Shipping & Sizing',
  //     content: (
  //       <View
  //         style={{
  //           flexDirection: 'row',
  //           justifyContent: 'space-between',
  //           borderWidth: 1,
  //           borderRadius: 6,
  //           borderColor: '#373943',
  //           paddingHorizontal: '3%',
  //           alignItems: 'center',
  //           paddingVertical: '3%',
  //         }}
  //       >
  //         <ProductDetailsItemInfo
  //           title={'Gross Weight'}
  //           value={productDetails?.grossWeight}
  //         />
  //         <ProductDetailsItemInfo
  //           title={'Net Weight'}
  //           value={productDetails?.netWeight}
  //         />
  //         <ProductDetailsItemInfo
  //           title={'Volume'}
  //           value={productDetails?.volume}
  //         />
  //       </View>
  //     ),
  //   },
  // ];
  // const dummyData = [
  //   {
  //     heading: 'Product Information',
  //     content: (
  //       <View>
  //         <View style={styles.rowStyle}>
  //           <ProductDetailsInputItem
  //             label={'Title'}
  //             initialValue={productData?.title ?? '-'}
  //             onChangeText={(text) =>
  //               setProductData({ ...productData, title: text })
  //             }
  //             disabled={!enableIcon}
  //             validation={[valueRequired]}
  //           />
  //           <ProductDetailsInputItem
  //             label={'Short Title'}
  //             initialValue={productData?.shortTitle ?? '-'}
  //             onChangeText={(text) =>
  //               setProductData({ ...productData, shortTitle: text })
  //             }
  //             disabled={!enableIcon}
  //           />
  //         </View>
  //         <View style={styles.MainContainer}>
  //           <TextInput
  //             style={[
  //               styles.TextInputStyleClass,
  //               {
  //                 borderColor: inputColor,
  //               },
  //             ]}
  //             onFocus={() => setFocus(true)}
  //             underlineColorAndroid="transparent"
  //             label={<Text style={styles.labelStyle}>Enter Description</Text>}
  //             selectionColor={colors.zonoWhite.color}
  //             numberOfLines={10}
  //             multiline={true}
  //             value={productData?.description ?? '-'}
  //             onChangeText={(text) =>
  //               setProductData({ ...productData, description: text })
  //             }
  //             underlineColor="transparent"
  //             theme={{
  //               colors: {
  //                 primary: 'transparent',
  //                 text: '#FFFFFF',
  //                 accent: 'transparent',
  //                 background: 'transparent',
  //                 placeholder: 'rgba(255, 255, 255, 0.5)',
  //               },

  //               fonts: {
  //                 regular: styles.inputFontStyle,
  //               },
  //             }}
  //             disabled={!enableIcon}
  //           />
  //         </View>
  //       </View>
  //     ),
  //   },
  //   {
  //     heading: 'Identifiers',
  //     content: (
  //       <View>
  //         <View style={styles.rowStyle}>
  //           <ProductDetailsInputItem
  //             label={'SKU'}
  //             initialValue={productData?.sku ?? '-'}
  //             onChangeText={(text) =>
  //               setProductData({ ...productData, sku: text })
  //             }
  //             disabled={data}
  //             validation={[valueRequired]}
  //           />
  //           <ProductDetailsInputItem
  //             label={'UPC'}
  //             initialValue={productData?.upc ?? '-'}
  //             onChangeText={(text) =>
  //               setProductData({ ...productData, upc: text })
  //             }
  //             disabled={!enableIcon}
  //           />
  //         </View>
  //         <ProductDetailsInputItem
  //           label={'HSN Code'}
  //           initialValue={productData?.hsn ?? '-'}
  //           onChangeText={(text) =>
  //             setProductData({ ...productData, hsn: text })
  //           }
  //           disabled={!enableIcon}
  //         />
  //       </View>
  //     ),
  //   },
  //   {
  //     heading: 'Pricing',
  //     content: (
  //       <View>
  //         <View style={styles.rowStyle}>
  //           <ProductDetailsInputItem
  //             label={'Price'}
  //             initialValue={productData?.price ?? '-'}
  //             onChangeText={(text) =>
  //               setProductData({ ...productData, price: text })
  //             }
  //             disabled={!enableIcon}
  //           />
  //           <ProductDetailsInputItem
  //             label={'MSRP'}
  //             initialValue={productData?.msrp?.toString() ?? '-'}
  //             onChangeText={(text) =>
  //               setProductData({ ...productData, msrp: text })
  //             }
  //             disabled={!enableIcon}
  //           />
  //         </View>
  //         <View style={{ marginTop: '1%', width: '48%' }}>
  //           <SelectDropDown
  //             title={'TAX Code'}
  //             optionList={taxResponse}
  //             multiSelect={false}
  //             initialValue={taxResponse?.filter(
  //               (x) => x?.id === productData?.taxCategory.toString()
  //               // (x)=>x?.mainText===productData?.
  //             )}
  //             onSelect={onSelectTaxCategory}
  //           />
  //         </View>
  //       </View>
  //     ),
  //   },
  // ];

  // const listingData = [
  //   {
  //     heading: 'Product Attributes',
  //     content: (
  //       <View>
  //         <View style={styles.rowStyle}>
  //           <ProductDetailsInputItem
  //             label={'Sort Order'}
  //             initialValue={productData?.sortOrder.toString() ?? '-'}
  //             onChangeText={(text) =>
  //               setProductData({ ...productData, sortOrder: text })
  //             }
  //             disabled={!enableIcon}
  //           />
  //           <ProductDetailsInputItem
  //             label={'Min Order Qty'}
  //             initialValue={productData?.minOrderQty.toString() ?? '-'}
  //             onChangeText={(text) =>
  //               setProductData({ ...productData, minOrderQty: text })
  //             }
  //             disabled={!enableIcon}
  //           />
  //         </View>
  //         <View style={styles.rowStyle}>
  //           <ProductDetailsInputItem
  //             label={'Max Order Qty'}
  //             initialValue={productData?.maxOrderQty.toString() ?? '-'}
  //             onChangeText={(text) =>
  //               setProductData({ ...productData, maxOrderQty: text })
  //             }
  //             disabled={!enableIcon}
  //           />
  //           <ProductDetailsInputItem
  //             label={'Qty Multiplier'}
  //             initialValue={productData?.qtyMultiplier.toString() ?? '-'}
  //             onChangeText={(text) =>
  //               setProductData({ ...productData, qtyMultiplier: text })
  //             }
  //             disabled={!enableIcon}
  //           />
  //         </View>
  //         <View style={styles.rowStyle}>
  //           <ProductDetailsInputItem
  //             label={'Warranty Information'}
  //             initialValue={productData?.warranty ?? '-'}
  //             onChangeText={(text) =>
  //               setProductData({ ...productData, warranty: text })
  //             }
  //             disabled={!enableIcon}
  //           />
  //           <ProductDetailsInputItem
  //             label={'Condition'}
  //             initialValue={productData?.condition ?? '-'}
  //             onChangeText={(text) =>
  //               setProductData({ ...productData, condition: text })
  //             }
  //             disabled={!enableIcon}
  //           />
  //         </View>
  //       </View>
  //     ),
  //   },
  //   {
  //     heading: 'Base Unit And Pack Size',
  //     content: (
  //       <View style={styles.rowStyle}>
  //         <ProductDetailsInputItem
  //           label={'Base UOM'}
  //           initialValue={productData?.baseUom ?? '-'}
  //           onChangeText={(text) =>
  //             setProductData({ ...productData, baseUom: text })
  //           }
  //           disabled={!enableIcon}
  //         />
  //         <ProductDetailsInputItem
  //           label={'Pack Size'}
  //           initialValue={productData?.packSize.toString() ?? '-'}
  //           onChangeText={(text) =>
  //             setProductData({ ...productData, packSize: text })
  //           }
  //           disabled={!enableIcon}
  //         />
  //       </View>
  //     ),
  //   },
  //   {
  //     heading: 'Shipping & Sizing',
  //     content: (
  //       <View>
  //         <View style={styles.rowStyle}>
  //           <ProductDetailsInputItem
  //             label={'Gross Weight'}
  //             initialValue={productData?.grossWeight?.toString()}
  //             onChangeText={(text) =>
  //               setProductData({ ...productData, grossWeight: text })
  //             }
  //             disabled={!enableIcon}
  //           />
  //           <ProductDetailsInputItem
  //             label={'Net Weight'}
  //             initialValue={productData?.netWeight?.toString()}
  //             onChangeText={(text) =>
  //               setProductData({ ...productData, netWeight: text })
  //             }
  //             disabled={!enableIcon}
  //           />
  //         </View>
  //         <ProductDetailsInputItem
  //           label={'Volume'}
  //           initialValue={productData?.volume?.toString()}
  //           onChangeText={(text) =>
  //             setProductData({ ...productData, volume: text })
  //           }
  //           disabled={!enableIcon}
  //         />
  //       </View>
  //     ),
  //   },
  // ];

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
  // const toggleSwitch = (screen) => {
  //   switch (screen) {
  //     case 'Details':
  //       return (
  //         <>
  //           {editableView ? (
  //             <View>
  //               {dummyData.map((item, key) => (
  //                 <ProductDetailsItem
  //                   key={key}
  //                   heading={item.heading}
  //                   content={item.content}
  //                 />
  //               ))}
  //             </View>
  //           ) : (
  //             <View>
  //               {viewData.map((item, key) => (
  //                 <ProductDetailsItem
  //                   key={key}
  //                   heading={item.heading}
  //                   content={item.content}
  //                 />
  //               ))}
  //             </View>
  //           )}
  //         </>
  //       );
  //     case 'Listing & Inventory':
  //       return (
  //         <>
  //           {editableView ? (
  //             <View>
  //               {listingData.map((item, key) => (
  //                 <ProductDetailsItem
  //                   key={key}
  //                   heading={item.heading}
  //                   content={item.content}
  //                 />
  //               ))}
  //             </View>
  //           ) : (
  //             <View>
  //               {viewListing.map((item, key) => (
  //                 <ProductDetailsItem
  //                   key={key}
  //                   heading={item.heading}
  //                   content={item.content}
  //                 />
  //               ))}
  //             </View>
  //           )}
  //         </>
  //       );
  //     case 'Facets':
  //       return (
  //         <>
  //           {editableView ? (
  //             <View>
  //               {FacetData.map((item, key) => (
  //                 <ProductDetailsItem
  //                   key={key}
  //                   heading={item.heading}
  //                   content={item.content}
  //                 />
  //               ))}
  //             </View>
  //           ) : (
  //             <View />
  //           )}
  //         </>
  //       );

  //     default:
  //       return (
  //         <View>
  //           {dummyData.map((item, key) => (
  //             <ProductDetailsItem
  //               key={key}
  //               heading={item.heading}
  //               content={item.content}
  //             />
  //           ))}
  //         </View>
  //       );
  //   }
  // };
  // return (
  //   <Modal visible={open} transparent animationType="fade">
  //     <Drawer
  //       open={open}
  //       onClose={closeDrawer}
  //       direction="right"
  //       className="bla bla bla"
  //       style={styles.drawer}
  //       overlayOpacity={0.2}
  //     >
  //       <View style={styles.container}>
  //         <Pressable
  //           style={styles.closeDrawer}
  //           onPress={() => {
  //             closeDrawer();
  //             setFacetEdit(false);
  //           }}
  //         >
  //           <Image
  //             source={{ uri: SVGS.CloseDrawer }}
  //             style={styles.arrowIcon}
  //           />
  //         </Pressable>
  //         <View style={{ flex: 2 }}>
  //           {editableView ? (
  //             <CreateProductHeader
  //               enable={enableIcon}
  //               create={isCreate}
  //               createProduct={productCreation}
  //               setProductData={setProductData}
  //               setFacetEdit={setFacetEdit}
  //               isValid={isValid}
  //             />
  //           ) : (
  //             <ProductDetailsHeader
  //               closeDrawer={closeDrawer}
  //               setFacetEdit={setFacetEdit}
  //             />
  //           )}
  //           <Divider style={styles.divider} />
  //           {!enableIcon ? (
  //             <View style={styles.productName}>
  //               <Text style={styles.regular}>{productDetails?.title}</Text>
  //             </View>
  //           ) : (
  //             <View style={styles.productName}>
  //               <Text style={styles.regular}></Text>
  //             </View>
  //           )}
  //           <View style={styles.tabView}>
  //             <TouchableOpacity
  //               onPress={() => {
  //                 setSelected('Details');
  //               }}
  //             >
  //               <Text
  //                 style={
  //                   selected === 'Details' ? styles.highlight : styles.medium
  //                 }
  //               >
  //                 Details
  //               </Text>
  //               {selected === 'Details' && (
  //                 <View style={[styles.underline, { width: 43 }]}></View>
  //               )}
  //             </TouchableOpacity>
  //             <TouchableOpacity
  //               onPress={() => {
  //                 setSelected('Listing & Inventory');
  //               }}
  //             >
  //               <Text
  //                 style={
  //                   selected === 'Listing & Inventory'
  //                     ? styles.highlight
  //                     : styles.medium
  //                 }
  //               >
  //                 Listing & Inventory
  //               </Text>
  //               {selected === 'Listing & Inventory' && (
  //                 <View style={[styles.underline, { width: 120 }]}></View>
  //               )}
  //             </TouchableOpacity>
  //             <TouchableOpacity
  //               onPress={() => {
  //                 setSelected('Facets');
  //               }}
  //             >
  //               <Text
  //                 style={
  //                   selected === 'Facets' ? styles.highlight : styles.medium
  //                 }
  //               >
  //                 Facets
  //               </Text>
  //               {selected === 'Facets' && (
  //                 <View style={[styles.underline, { width: 40 }]}></View>
  //               )}
  //             </TouchableOpacity>
  //           </View>
  //           <div
  //             style={{
  //               overflowY: 'scroll',
  //               overflowX: 'hidden',
  //               height: '88vh',
  //             }}
  //           >
  //             <View style={{ paddingBottom: 265, height: 'auto' }}>
  //               {toggleSwitch(selected)}
  //             </View>
  //           </div>
  //         </View>
  //       </View>
  //     </Drawer>
  //   </Modal>
  // );
  return null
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
  rowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // alignItems: 'center',
    alignItems: 'flex-start',
  },
  rowStyle2: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 20,
  },
  MainContainer: {
    justifyContent: 'flex-start',
    marginVertical: 10,
    borderRadius: 10,
  },

  TextInputStyleClass: {
    textAlign: 'start',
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
    fontFamily: 'Fira Sans,',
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
  },
  attributes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: '3%',
    paddingVertical: '3%',
    alignItems: 'flex-start',
  },
});

const mapDispatchToProps = {
  // postProductDetails: productsOperations.postProductDetails,
  // getTaxCategory: productsOperations.getTaxCategory,
};

export default connect(null, mapDispatchToProps)(ProductDetailsDrawer);
