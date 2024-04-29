import {
  facetDataObj,
  getFacetsData,
  ProductDetailsInputData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  fontConfig,
  SelectDropDown,
  titleTruncate,
} from '@zonofi/shared';
import _ from 'lodash';
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface ProductFacetsProps {
  productData: ProductDetailsInputData;
  facetEdit: boolean;
  selectedFacetData: facetDataObj[];
  onDeleteFacetValue: (id: string, value: string, name: string) => void;
  onDeleteFacet: (id: string, name: string) => void;
  setVisible: (id: string) => void;
  toggleValues: (id: string) => void;
}

export const ProductFacets: React.FC<ProductFacetsProps> = ({
  productData,
  facetEdit,
  selectedFacetData,
  onDeleteFacetValue,
  onDeleteFacet,
  setVisible,
  toggleValues,
}) => {
  const facetDataVariable = facetEdit ? selectedFacetData : productData?.facets;
  // const facetData = useAppSelector(getFacetsData);
  // const FACET_LIST = facetData?.map((item) => {
  //   return { mainText: item?.name, id: item?.id.toString() };
  // });

  return (
    <></>
    // <View>
    //   {facetDataVariable?.map((obj) => {
    //     const limit =
    //       selectedFacetData?.filter((x) => x.id === obj.id.toString())[0]
    //         ?.limit ?? 2;
    //     return (
    //       <View style={styles.rowStyle2}>
    //         <View style={styles.borderStyle}>
    //           <Text style={styles.text}>Name</Text>
    //           <Text style={styles.text2}>{obj.name}</Text>
    //         </View>
    //         <View style={styles.borderStyle2}>
    //           <Text style={styles.text}>Value</Text>
    //           <View
    //             style={{
    //               display: 'flex',
    //               flexDirection: 'row',
    //               maxWidth: 265,
    //               flexWrap: 'wrap',
    //             }}
    //           >
    //             {obj.values.slice(0, limit).map((item) => {
    //               return (
    //                 <View style={styles.facetValue}>
    //                   <Text style={styles.span1}>
    //                     {_.isString(item)
    //                       ? item
    //                       : titleTruncate(item?.facetValue ?? '', 15)}
    //                   </Text>
    //                   <TouchableOpacity
    //                     style={styles.span2}
    //                     //@ts-ignore
    //                     disabled={obj?.isDisabled}
    //                     onPress={() =>
    //                       onDeleteFacetValue(
    //                         obj.id?.toString(),
    //                         //@ts-ignore
    //                         item,
    //                         obj.name
    //                       )
    //                     }
    //                   >
    //                     <Text style={styles.white}>✖</Text>
    //                   </TouchableOpacity>
    //                 </View>
    //               );
    //             })}
    //             {obj?.values?.length > 2 && (
    //               <TouchableOpacity
    //                 style={styles.toggleStyle}
    //                 onPress={() => toggleValues(obj?.id?.toString())}
    //               >
    //                 {limit > 2 ? (
    //                   <Text style={styles.white}>-</Text>
    //                 ) : (
    //                   <Text style={styles.white}>+{obj.values.length - 2}</Text>
    //                 )}
    //               </TouchableOpacity>
    //             )}
    //           </View>
    //         </View>
    //         <View style={{ justifyContent: 'space-between', marginLeft: 10 }}>
    //           <View
    //             style={{
    //               height: 24,
    //               width: 24,
    //               borderRadius: 12,
    //               backgroundColor: '#9295A51A',
    //               justifyContent: 'center',
    //               alignItems: 'center',
    //               alignSelf: 'center',
    //             }}
    //           >
    //             <Icon
    //               type={'feather'}
    //               name={'edit-2'}
    //               size={11}
    //               color={'#FFFFFF'}
    //               onPress={() => setVisible(obj.id.toString())}
    //               style={{ alignSelf: 'center' }}
    //             />
    //           </View>
    //           <View
    //             style={{
    //               height: 24,
    //               width: 24,
    //               borderRadius: 12,
    //               backgroundColor: '#9295A51A',
    //               justifyContent: 'center',
    //               alignItems: 'center',
    //               alignSelf: 'center',
    //             }}
    //           >
    //             <Icon
    //               type={'antdesign'}
    //               name={'delete'}
    //               size={11}
    //               color={'#FFFFFF'}
    //               onPress={() => {
    //                 setTimeout(() => {
    //                   onDeleteFacet(obj?.id?.toString(), obj?.name);
    //                 }, 500);
    //               }}
    //               style={{ alignSelf: 'center' }}
    //             />
    //           </View>
    //         </View>
    //       </View>
    //     );
    //   })}
    //   <View style={styles.rowStyle}>
    //     <View style={{ marginTop: '1%', width: '46%' }}>
    //       <SelectDropDown
    //         title={'Name'}
    //         optionList={FACET_LIST}
    //         multiSelect={false}
    //         enableSearch={true}
    //         onSelect={onSelectFacetList}
    //         initialValue={resetValues}
    //       />
    //     </View>
    //     <View style={{ marginTop: '1%', width: '46%' }}>
    //       <SelectDropDown
    //         color={'#2D7D9A'}
    //         title={'Value'}
    //         optionList={facetValuesList}
    //         multiSelect={true}
    //         initialValue={resetValues}
    //         enableSearch={true}
    //         onSelect={onSelectFacetValueList}
    //       />
    //     </View>
    //     <TouchableOpacity
    //       activeOpacity={0.7}
    //       onPress={setFacetData}
    //       style={{ alignSelf: 'center' }}
    //     >
    //       <Icon
    //         type={'antdesign'}
    //         name={'pluscircle'}
    //         color={'#2D2F39'}
    //         size={24}
    //       />
    //     </TouchableOpacity>
    //   </View>
    // </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  text: {
    ...fontConfig.default.regular,
    fontSize: 13,
    color: colors.manatee.color,
    lineHeight: 18,
  },
  toggleStyle: {
    borderRadius: 3,
    backgroundColor: '#2D2F39',
    height: 19,
    width: 24,
    display: 'flex',
    color: colors.white.color,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowStyle2: {
    display: 'flex',
    flexDirection: 'row',
    marginBottom: 20,
  },
  borderStyle: {
    border: '1px solid #34353E',
    borderRadius: 4,
    width: 144,
    height: 'auto',
    minHeight: 50,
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
    flexWrap: 'wrap',
  },
  text2: {
    color: colors.white.color,
    fontSize: 18,
    ...fontConfig.default.regular,
  },
  facetValue: {
    width: 'auto',
    maxWidth: '100%',
    height: 19,
    borderRadius: 3,
    backgroundColor: colors.tealBlue.color,
    marginRight: 8,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  span1: {
    color: colors.white.color,
    fontSize: 13,
  },
  white: { color: colors.white.color },
  rowStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // alignItems: 'center',
    alignItems: 'flex-start',
  },
  span2: {
    borderLeftWidth: 1,
    borderColor: colors.white.color,
    borderType: 'solid',
    color: colors.white.color,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
  },
});
export default ProductFacets;
