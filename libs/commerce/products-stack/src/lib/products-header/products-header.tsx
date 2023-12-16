import { Pagination, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, StyleSheet } from 'react-native';
import ProductSummaryItem from '../product-summary-item/product-summary-item';

/* eslint-disable-next-line */
export interface ProductsHeaderProps {
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  setPageNo: (value: number) => void;
  pageNo: number;
  lastPage: number;
  totalActive: number;
  totalInactive: number;
  totalUnderPromotions: number;
}

export const ProductsHeader: React.FC<ProductsHeaderProps> = ({
  startRecord,
  endRecord,
  totalRecords,
  setPageNo,
  pageNo,
  lastPage,
  totalActive,
  totalInactive,
  totalUnderPromotions,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const data = [
    {
      text: 'Total Inactive',
      value: totalInactive,
      color: '#E85B49',
    },
    {
      text: 'Total Active',
      value: totalActive,
      color: '#1EC17F',
    },
    {
      text: 'Total Under Schemes',
      value: totalUnderPromotions,
      color: '#D59351',
    },
  ];

  return (
    <View style={styles.header}>
      <View style={styles.container}>
        {data.map((item) => (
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

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  header: {
    height: '10%',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
    flexDirection: 'row',
    position: 'relative',
    marginVertical: '1.5%',
  },
  container: {
    flexDirection: 'row',
    width: '50%',
    justifyContent: 'space-between',
  },
});
export default ProductsHeader;
