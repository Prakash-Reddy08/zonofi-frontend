import { Pagination } from '@zonofi/shared';
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StyleSheet,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import ProductSummaryItem from '../product-summary-item/product-summary-item';

/* eslint-disable-next-line */
export interface ProductsHeaderProps {
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  setPageNo: (value: number) => void;
  pageNo: number;
  lastPage: number;
}

export const ProductsHeader: React.FC<ProductsHeaderProps> = ({
  startRecord,
  endRecord,
  totalRecords,
  setPageNo,
  pageNo,
  lastPage,
}) => {
  const dummyData = [
    {
      text: 'Total Inactive',
      value: '25,000',
      color: '#E85B49',
    },
    {
      text: 'Total Inactive',
      value: '10,250,00',
      color: '#1EC17F',
    },
    {
      text: 'Total Under Schemes',
      value: '10,000',
      color: '#D59351',
    },
  ];
  return (
    <View style={styles.header}>
      <View
        style={{
          flexDirection: 'row',
          width: '50%',
          justifyContent: 'space-between',
        }}
      >
        {dummyData.map((item) => (
          <ProductSummaryItem
            text={item?.text}
            value={item?.value}
            color={item?.color}
          />
        ))}
      </View>
      <Pagination
        startRecord={startRecord}
        endRecord={endRecord}
        totalRecords={totalRecords}
        pageNo={pageNo}
        lastPage={lastPage}
        setPageNo={setPageNo}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    height: '10%',
    // backgroundColor: '#232630',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
    flexDirection: 'row',
    position: 'relative',
  },
});
export default ProductsHeader;
