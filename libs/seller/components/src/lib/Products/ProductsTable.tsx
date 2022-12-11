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
      ? `${title.substring(0, total - 3)}...`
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
                justifyContent: 'flex-start',
                color: '#9295A5',
                fontSize: 12,
                width: '6rem',
                height: 14,
                marginLeft: 15,
                font: 'normal normal normal 12px/15px Fira Sans',
                textAlign: 'start',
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
                width: '6rem',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                marginLeft: 15,
                fontFamily: 'Fira Sans',
                // paddingLeft: '1%',
                height: 44,
                textAlign: 'start',
              }}
            >
              {data?.variants[0]?.sku ?? '-'}
            </div>
          );
        },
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
                textAlign: 'start',
                marginLeft: '-10%',
                alignItems: 'center',
                width: '5rem',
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
                display: 'flex',
                justifyContent: 'flex-start',
                flexDirection: 'row',
                width: '15rem',
                marginLeft: '-5%',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                textAlign: 'start',
              }}
            >
              {titleTruncate(data?.translations[0]?.name ?? '-', 25)}
            </div>
          );
        },
      },
      {
        id: 'mdm-code',
        Header: () => {
          return (
            <div
              style={{
                borderBottomWidth: 0.1,
                borderBottomColor: '#292933',
                justifyContent: 'flex-start',
                color: '#9295A5',
                fontSize: 12,
                width: '10rem',
                height: 14,
                marginLeft: '30%',
                font: 'normal normal normal 12px/15px Fira Sans',
                textAlign: 'start',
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
                width: '10rem',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                justifyContent: 'flex-start',
                marginLeft: '24%',
                height: 44,
                textAlign: 'start',
              }}
            >
              {'-'}
            </div>
          );
        },
      },
      {
        id: 'mrp',
        Header: () => {
          return (
            <div
              style={{
                borderBottomWidth: 0.1,
                borderBottomColor: '#292933',
                justifyContent: 'flex-end',
                color: '#9295A5',
                fontSize: 12,
                width: '10rem',
                marginLeft: '-25%',
                height: 14,
                font: 'normal normal normal 12px/15px Fira Sans',
                textAlign: 'end',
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
                width: '10rem',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                marginLeft: '-28%',
                justifyContent: 'flex-end',
                fontFamily: 'Fira Sans',
                color: 'white',
                textAlign: 'end',
              }}
            >
              {data?.variants[0]?.productVariantPrices[0]?.price ?? '-'}
            </span>
          );
        },
      },
      {
        id: 'hsn-code',
        Header: () => {
          return (
            <div
              style={{
                borderBottomWidth: 0.1,
                borderBottomColor: '#292933',
                justifyContent: 'flex-start',
                color: '#9295A5',
                fontSize: 12,
                width: '10rem',
                height: 14,
                marginLeft: '15%',
                font: 'normal normal normal 12px/15px Fira Sans',
                textAlign: 'start',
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
                width: '10rem',
                display: 'flex',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                justifyContent: 'flex-start',
                marginLeft: '20%',
                height: 44,
                textAlign: 'start',
              }}
            >
              {'-'}
            </div>
          );
        },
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
                width: '15rem',
                alignItems: 'center',
                marginLeft: '-10%',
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
                display: 'flex',
                width: '15rem',
                justifyContent: 'flex-start',
                marginLeft: '-3%',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                textAlign: 'start',
              }}
            >
              {titleTruncate(data?.translations[0]?.description ?? '-', 25)}
            </div>
          );
        },
      },
      {
        id: 'franchise',
        Header: () => {
          return (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'flex-start',
                textAlign: 'left',
                marginLeft: 10,
                width: '10rem',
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
                display: 'flex',
                justifyContent: 'flex-start',
                width: '10rem',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                marginLeft: '15%',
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
                width: '10rem',
                marginLeft: 8,
                color: '#9295A5',
                textAlign: 'start',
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
                width: '10rem',
                display: 'flex',
                marginLeft: '20%',
                flexDirection: 'row',
                fontSize: 14,
                fontFamily: 'Fira Sans',
                textAlign: 'start',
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
