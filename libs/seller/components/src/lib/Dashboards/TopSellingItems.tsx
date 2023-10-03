import React from 'react';
import { AllInclusiveTable, ThemeContext, colors } from '@zonofi/shared';
import { useContext } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../Assets';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { getConfigByTableKey, useAppSelector } from '@zonofi/seller-rtk-store';

const data = [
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
export const TopSellingItems = () => {
  const { theme } = useContext(ThemeContext);
  const Header = () => {
    return (
      <View style={[styles.header]}>
        <Text style={{ ...theme.fontConfig.segoeUIBold, fontSize: 14 }}>
          {' '}
          Top 5 Moving Products
        </Text>
        <View style={[styles.headerRightSection]}>
          <View style={{ flexDirection: 'row' }}>
            <Text
              style={{
                ...theme.fontConfig.segoeUISemiBold,
                fontSize: 14,
                color: colors.steelBlue.color,
              }}
            >
              This Month
            </Text>{' '}
            <View style={{ marginLeft: 4 }}>
              <Icon
                type={'entypo'}
                name={'chevron-thin-down'}
                size={14}
                color={colors.steelBlue.color}
              />
            </View>
          </View>
          <Image
            source={{ uri: Z_SVGS.DownloadNew }}
            style={{
              width: 24,
              height: 24,
            }}
          />
        </View>
      </View>
    );
  };

  const Table = () => {
    return <Text> This is table</Text>;
  };

  const columnConfig = {
    skuCode: {
      name: 'SKU',
      isHyperlink: true,
    },
    productTitle: {
      name: 'Product Title',
    },
    saleAmount: { name: 'Sale Amount', alignment: 'flex-end' },
  };

  const percentageComponent = (item: any) => {
    return (
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Text>{item.saleAmount}</Text>
        <Text
          style={[
            {
              ...theme.fontConfig.segoeUISemiBold,
              fontSize: 14,
              color: item?.change.increase ? '#33BE00' : '#FF0000',
              marginRight: 5,
            },
          ]}
        >
          {' '}
          {item?.change?.percent ?? '1.2%'}
        </Text>
        <Icon
          type="antdesign"
          name={item?.change.increase ? 'arrowup' : 'arrowdown'}
          color={item?.change.increase ? '#33BE00' : '#FF0000'}
        />
      </View>
    );
  };
  const getRowCellDataMap = (data: any[]) => {
    return data?.map((item) => ({
      skuCode: item.skuCode,
      productTitle: item.productTitle,
      saleAmount:  percentageComponent(item),
    }));
  };

  const columns = useReactTableCell(
    // @ts-ignore
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );
  return (
    <View style={[styles.container]}>
      <Header />
      <AllInclusiveTable
      customStyles={{
        borderBottom: '1px solid #616976',
        borderTop: ''
      }}
        columns={columns}
        data={getRowCellDataMap(data) ?? []}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: colors.zonoWhite.color,
    borderWidth: 1,
    borderColor: '#DFE0E0',
    borderRadius: 8,
  },
  header: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
  },
  headerRightSection: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
});
