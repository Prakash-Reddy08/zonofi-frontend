import { SVGS } from '@zonofi/commerce-design-system';
import { getSelectedTab, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  colors,
  currencyFormat,
  fontConfig,
  ReactTable,
  SchemeActionButtons,
  Strings,
} from '@zonofi/shared';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

/* eslint-disable-next-line */
export interface SelectedProductsListProps {}

interface MOCK_PRODUCTS_INTERFACE {
  sku: string;
  title: string;
  mdmCode: string;
  price: number;
  baseUOM: string;
  hsnCode: string;
}

const MOCK_DATA: MOCK_PRODUCTS_INTERFACE[] = [];

const tableHeader = (headerText: string) => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'flex-start',
        textAlign: 'left',
        width: headerText === 'Title' ? '20vw' : '',
        marginLeft: headerText === 'SKU' ? 10 : 0,
      }}
    >
      <span
        style={{
          textAlign: 'left',
          fontSize: '12px',
          color: colors.lightGrey.color,
          ...fontConfig.default.regular,
          paddingLeft: headerText === 'Price' ? '6px' : '',
        }}
      >
        {headerText}
      </span>
    </div>
  );
};

const columns = [
  {
    id: 'sku',
    Header: () => {
      return tableHeader('SKU');
    },
    accessor: (data: MOCK_PRODUCTS_INTERFACE) => {
      return (
        <div
          style={{
            flexDirection: 'row',
            display: 'flex',
            marginLeft: 10,
          }}
        >
          <div
            style={{
              textAlign: 'left',
              fontSize: '14px',
              ...fontConfig.default.regular,
            }}
          >
            {data.sku ?? '-'}
          </div>
        </div>
      );
    },
  },
  {
    id: 'title',
    Header: () => {
      return tableHeader('Title');
    },
    accessor: (data: MOCK_PRODUCTS_INTERFACE) => {
      const skuName = data.title ?? '-';
      return (
        <div
          style={{
            textAlign: 'left',
            fontSize: '14px',
            ...fontConfig.default.regular,
            flexDirection: 'row',
            display: 'flex',
            width: '20vw',
            marginLeft: '2%',
          }}
        >
          <p
            style={{
              textOverflow: 'ellipsis',
              margin: 0,
              overflow: 'hidden',
              maxWidth: '250px',
              whiteSpace: 'nowrap',
            }}
          >
            {skuName}
          </p>
        </div>
      );
    },
  },
  {
    id: 'mdm',
    Header: () => {
      return tableHeader('MDM Code');
    },
    accessor: (data: MOCK_PRODUCTS_INTERFACE) => {
      return (
        <div
          style={{
            flexDirection: 'row',
            display: 'flex',
            marginLeft: '4%',
          }}
        >
          <div
            style={{
              textAlign: 'left',
              fontSize: '14px',
              ...fontConfig.default.regular,
            }}
          >
            {data.mdmCode ?? '-'}
          </div>
        </div>
      );
    },
  },
  {
    id: 'Price',
    Header: () => {
      return tableHeader('Price');
    },
    accessor: (data: MOCK_PRODUCTS_INTERFACE) => {
      const price = data?.price ?? 0;
      return (
        <div
          style={{
            textAlign: 'left',
            fontSize: '14px',
            ...fontConfig.default.regular,
            marginLeft: '8%',
          }}
        >
          {currencyFormat.format(price)}
        </div>
      );
    },
  },
  {
    id: 'UOM',
    Header: () => {
      return tableHeader('Base UOM');
    },
    accessor: (data: MOCK_PRODUCTS_INTERFACE) => {
      return (
        <div
          style={{
            textAlign: 'left',
            fontSize: '14px',
            ...fontConfig.default.regular,
            marginLeft: '10%',
          }}
        >
          {data?.baseUOM ?? '-'}
        </div>
      );
    },
  },
  {
    id: 'hsm',
    Header: () => {
      return tableHeader('HSN Code');
    },
    accessor: (data: MOCK_PRODUCTS_INTERFACE) => {
      return (
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        >
          <div
            style={{
              textAlign: 'left',
              fontSize: '14px',
              ...fontConfig.default.regular,
              marginLeft: '12%',
            }}
          >
            {data?.hsnCode ?? '-'}
          </div>
          <img
            src={SVGS.Delete}
            style={{
              marginRight: '30px',
            }}
          />
        </div>
      );
    },
  },
];

export const SelectedProductsList: React.FC<SelectedProductsListProps> = () => {
  const selection = useAppSelector(getSelectedTab);

  return (
    <View style={{ maxHeight: '44vh' }}>
      {selection === SchemeActionButtons.RULEINFO ? (
        <View />
      ) : (
        <>
          <View style={styles.container}>
            <Text style={styles.text}>
              {Strings.SELECTED_PRODUCTS.replace(
                'X',
                MOCK_DATA.length.toString()
              )}
            </Text>
          </View>
          {MOCK_DATA.length > 0 && (
            <ReactTable
              data={MOCK_DATA ?? []}
              columns={columns}
              padding={16}
              isCustomer={false}
              navigation={() => {}}
            />
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingVertical: '1%' },
  text: {
    ...fontConfig.default.bold,
    fontSize: 16,
    color: colors.white.color,
  },
});

export default SelectedProductsList;
