import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useRef } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ConsolidatedDataStrip } from './consolidated-data-strip';
import {
  DistributorReturnsChart,
  GaugeChart,
  OTIFChart,
  SalesReportChart,
  TopSellingItems,
} from '../../Dashboards';
import { FlatList } from 'react-native';
import { Animated } from 'react-native';
import { TopHeader } from '../DistributorHome/TopHeader';
const productsData = [
  {
    skuCode: '2030000110',
    productTitle: 'NEO MERCAZOLE',
    saleAmount: '134.6 Lakh',
    change: {
      percent: '1.2%',
      increase: true,
    },
  },
  {
    skuCode: '2030000110',
    productTitle: 'NEO MERCAZOLE',
    saleAmount: '164 Lakh ',
    change: {
      percent: '1.2%',
      increase: true,
    },
  },
  {
    skuCode: '2030000110',
    productTitle: 'NEO MERCAZOLE',
    saleAmount: '154.7 Lakh',
    change: {
      percent: '1.2%',
      increase: true,
    },
  },
  {
    skuCode: '2030000110',
    productTitle: 'NEO MERCAZOLE',
    saleAmount: '164.7 Lakh',
    change: {
      percent: '1.2%',
      increase: true,
    },
  },
  {
    skuCode: '2030000110',
    productTitle: 'NEO MERCAZOLE',
    saleAmount: '164.8 Lakh',
    change: {
      percent: '1.2%',
      increase: false,
    },
  },
];
const productcolumnConfig = {
  skuCode: {
    name: 'SKU',
    isHyperlink: true,
  },
  productTitle: {
    name: 'Product Title',
  },
  saleAmount: { name: 'Sale Amount', alignment: 'flex-end' },
};

const schemeColumnConfig = {
  skuCode: {
    name: 'Scheme Code',
    isHyperlink: true,
  },
  productTitle: {
    name: 'Scheme Name',
  },
  saleAmount: { name: 'Sale Amount', alignment: 'flex-end' },
};
export const CompanyHome: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const scrollPosition = useRef(new Animated.Value(0)).current;
  return (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
        paddingHorizontal: 15,
        paddingVertical: 8,
      }}
    >
      <TopHeader scrollPosition={scrollPosition} />
      <Animated.ScrollView
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollPosition } } }],
          { useNativeDriver: false }
        )}
        contentInsetAdjustmentBehavior="automatic"
      >
        <ConsolidatedDataStrip />
        <View>
          <Text
            style={[
              {
                ...theme.fontConfig.semiBold,
                fontSize: 20,
                paddingHorizontal: 20,
                paddingBottom: 10,
              },
            ]}
          >
            Matrics
          </Text>
          {/* <div
            style={{
              display: 'grid',
              gap: 20,
              gridTemplateColumns: '49% 49%',
              justifyContent: 'space-between',
              overflowY: 'auto',
            }}
          > */}
          {/* <GaugeChart /> */}
          <FlatList
            contentContainerStyle={[
              {
                justifyContent: 'space-between',
              },
              styles.gap20,
            ]}
            columnWrapperStyle={[styles.gap20]}
            data={[
              <SalesReportChart />,
              <OTIFChart />,
              <TopSellingItems
                headerText="Top 5 Moving Products"
                data={productsData}
                columnConfig={productcolumnConfig}
              />,
              <TopSellingItems
                headerText="Top 5 Schemes"
                data={productsData}
                columnConfig={schemeColumnConfig}
              />,
              <DistributorReturnsChart />,
            ]}
            numColumns={2}
            renderItem={({ item }) => item}
          />

          {/* </div> */}
        </View>
      </Animated.ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gap20: {
    // @ts-ignore
    gap: 20,
  },
});
