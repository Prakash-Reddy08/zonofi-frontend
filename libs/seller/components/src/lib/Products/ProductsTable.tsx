import moment from 'moment-timezone';
import React, { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import _ from 'lodash';
import ReactTable from '../ReactTable';
import {
  getProductsState,
  Product,
  useAppSelector,
} from '@zonofi/seller-store';
import Icon from 'react-native-easy-icon';

const ProductsTable = (props) => {
  const state = useAppSelector(getProductsState);
  const [data, setData] = useState<Product[]>([]);
  useEffect(() => {
    const data = state?.product?.map((object) => {
      return { ...object, id: object.id };
    });
    setData(data);
  }, [state?.product]);
  const titleTruncate = (title: string, total: number) => {
    return title && title.length > total
      ? `${title.substring(0, total - 5)}...`
      : title;
  };
  const columns = useMemo(
    () => [
      {
        id: 'sku-code',
        Header: () => {
          return (
            <div
              style={{
                borderBottomWidth: 0.1,
                borderBottomColor: '#292933',
                justifyContent: 'center',
                color: '#9295A5',
                fontSize: 12,
                width: 90,
                height: 14,
                marginLeft: 15,
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              SKU Code
            </div>
          );
        },
        accessor: (data: Product) => {
          return (
            <div
              style={{
                alignItems: 'center',
                width: '50%',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                // marginLeft: '15%',
                fontFamily: 'Fira Sans',
                // paddingLeft: '1%',
                height: 44,
                justifyContent: 'flex-end',
                textAlign: 'end',
              }}
            >
              {data?.variants[0]?.sku ?? '-'}
            </div>
          );
        },
        alignment: 'flex-end',
      },
      {
        id: 'sku-name',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'flex-start',
                textAlign: 'right',
                // marginLeft: 10,
                width: 100,
                color: '#9295A5',
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              SKU Name
            </div>
          );
        },
        accessor: (data: Product) => {
          return (
            <div
              style={{
                alignItems: 'center',
                // width: '120px',
                display: 'flex',
                justifyContent: 'flex-start',
                // marginLeft: 10,
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                textAlign: 'left',
              }}
            >
              {titleTruncate(data?.translations[0]?.name ?? '-', 21)}
            </div>
          );
        },
        alignment: 'flex-start',
      },
      {
        id: 'mdm-code',
        Header: () => {
          return (
            <div
              style={{
                borderBottomWidth: 0.1,
                borderBottomColor: '#292933',
                justifyContent: 'flex-end',
                color: '#9295A5',
                fontSize: 12,
                width: '40%',
                height: 14,
                marginLeft: 10,
                font: 'normal normal normal 12px/15px Fira Sans',
                textAlign: 'end',
              }}
            >
              MDM Code
            </div>
          );
        },
        accessor: (data: Product) => {
          return (
            <div
              style={{
                alignItems: 'center',
                width: '40%',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                justifyContent: 'flex-end',
                // marginLeft: '4%',
                fontFamily: 'Fira Sans',
                color: 'white',
                textAlign: 'end',
              }}
            >
              {'-'}
            </div>
          );
        },
        alignment: 'flex-end',
      },
      {
        id: 'mrp',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'flex-end',
                // width: 110,
                width: '24%',
                color: '#9295A5',
                textAlign: 'end',
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Price
            </div>
          );
        },
        accessor: (data: Product) => {
          return (
            <span
              style={{
                alignItems: 'center',
                // width: '130px',
                width: '30%',
                display: 'flex',
                justifyContent: 'flex-end',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                textAlign: 'end',
              }}
            >
              {data?.variants[0]?.productVariantPrices[0]?.price ?? '-'}
            </span>
          );
        },
        alignment: 'flex-end',
      },
      {
        id: 'hsn-code',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'flex-end',
                textAlign: 'end',
                // marginLeft: 10,
                // width: 120,
                width: '30%',
                color: '#9295A5',
                // marginRight: '15%',
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              HSN Code
            </div>
          );
        },
        accessor: (data: Product) => {
          return (
            <div
              style={{
                alignItems: 'center',
                // width: '120px',
                width: '40%',
                display: 'flex',
                justifyContent: 'flex-end',
                // marginLeft: '15%',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                textAlign: 'end',
              }}
            >
              {'-'}
            </div>
          );
        },
        alignment: 'flex-end',
      },
      {
        id: 'description',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'flex-start',
                // marginLeft: 8,
                // width: 100,
                width: '10%',
                color: '#9295A5',
                textAlign: 'start',
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Description
            </div>
          );
        },
        accessor: (data: Product) => {
          return (
            <div
              style={{
                alignItems: 'center',
                width: '130px',
                display: 'flex',
                // justifyContent: 'flex-end',
                // marginLeft: '17%',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                textAlign: 'start',
              }}
            >
              {titleTruncate(data?.translations[0]?.description ?? '-', 21)}
            </div>
          );
        },
        alignment: 'flex-start',
      },
      {
        id: 'franchise',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                // justifyContent: 'center',
                textAlign: 'right',
                marginLeft: 2,
                width: 100,
                color: '#9295A5',

                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Franchise
            </div>
          );
        },
        accessor: (data: Product) => {
          return (
            <div
              style={{
                alignItems: 'center',
                width: '72%',
                display: 'flex',
                textAlign: 'right',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                marginLeft: '17%',
              }}
            >
              {data?.facetValues[1]?.code ?? '-'}
            </div>
          );
        },
      },
      {
        id: 'brand',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                // justifyContent: 'center',
                textAlign: 'right',
                marginLeft: 2,
                width: 100,
                color: '#9295A5',
                font: 'normal normal normal 12px/15px Fira Sans',
              }}
            >
              Brand
            </div>
          );
        },
        accessor: (data: Product) => {
          return (
            <div
              style={{
                alignItems: 'center',
                width: '72%',
                display: 'flex',
                textAlign: 'right',
                flexDirection: 'row',
                fontSize: 14,

                fontFamily: 'Fira Sans',
                marginLeft: '17%',
              }}
            >
              {data?.facetValues[0]?.code ?? '-'}
            </div>
          );
        },
      },
    ],
    []
  );

  return (
    <View style={{ height: '100%' }}>
      <br />
      {data?.length > 0 ? (
        <ReactTable
          columns={columns}
          padding={5}
          data={data ?? []}
          isloading={state?.productLoadingState}
          isCustomer={false}
          navigation={() => {}}
        />
      ) : (
        <View
          style={{
            marginTop: '19%',
          }}
        >
          <Text
            style={{
              color: 'gray',
              fontSize: 18,
              textAlign: 'center',
            }}
          >
            No Product Data found
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({});

export default ProductsTable;
